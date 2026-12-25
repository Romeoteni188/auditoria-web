#!/usr/bin/env bash
# Recon automatizado - Vaultix (DockerLabs)
# Usa herramientas ya existentes en Kali/GitHub: nmap, dig, whatweb, ffuf,
# gobuster, katana, httpx. Crea un tunel IPv4 -> IPv6-loopback temporal para
# poder apuntarlas al nginx [::]:80 y al bind 127.0.0.1:53 del contenedor.
#
# Uso: ./recon_vaultix.sh [TARGET_IP] [CONTAINER_NAME]
set -uo pipefail

TARGET="${1:-172.17.0.2}"
CONTAINER="${2:-vaultix_container}"
OUT="$(cd "$(dirname "$0")" && pwd)/recon"
BRIDGE="/tmp/bridge_vaultix.php"
VHOST="vigilis-secure.vaultix.es"
HTTP="http://${TARGET}:8080"

mkdir -p "$OUT"
log(){ printf '\n[+] %s\n' "$*"; }
run(){ printf '\n--- %s ---\n' "$*" | tee -a "$OUT/00_comandos.txt"; "$@" 2>&1 | tee -a "$OUT/00_salida.txt"; }

log "Creando tunel IPv4->IPv6/loopback dentro de $CONTAINER (8080->[::1]:80, 5353->127.0.0.1:53)"
cat > "$BRIDGE" << 'PHP'
<?php
$s4 = socket_create(AF_INET, SOCK_STREAM, SOL_TCP);
socket_set_option($s4, SOL_SOCKET, SO_REUSEADDR, 1);
socket_bind($s4, '0.0.0.0', 8080); socket_listen($s4);
$s53 = socket_create(AF_INET, SOCK_STREAM, SOL_TCP);
socket_set_option($s53, SOL_SOCKET, SO_REUSEADDR, 1);
socket_bind($s53, '0.0.0.0', 5353); socket_listen($s53);
while (true) {
    $r = [$s4, $s53]; $w = null; $e = null;
    if (!socket_select($r, $w, $e, null)) continue;
    foreach ($r as $srv) {
        $client = socket_accept($srv); if (!$client) continue;
        $isWeb = ($srv === $s4);
        $pid = pcntl_fork();
        if ($pid === 0) {
            socket_close($s4); socket_close($s53);
            $up = @socket_create($isWeb ? AF_INET6 : AF_INET, SOCK_STREAM, SOL_TCP);
            $ok = $up && @socket_connect($up, $isWeb ? '::1' : '127.0.0.1', $isWeb ? 80 : 53);
            if (!$ok) { socket_close($client); exit(0); }
            while (true) {
                $read = [$client, $up]; $w = null; $e = null;
                if (socket_select($read, $w, $e, 1) < 1) continue;
                foreach ($read as $s) {
                    $data = @socket_read($s, 65536, PHP_BINARY_READ);
                    if ($data === false || $data === '') exit(0);
                    @socket_write($s === $client ? $up : $client, $data, strlen($data));
                }
            }
        }
        socket_close($client);
        if ($pid > 0) pcntl_wait($st, WNOHANG);
    }
}
PHP
docker exec "$CONTAINER" sh -c 'pkill -f bridge_vaultix.php 2>/dev/null || true' >/dev/null 2>&1 || true
docker cp "$BRIDGE" "$CONTAINER:/tmp/bridge_vaultix.php" >/dev/null
docker exec -d "$CONTAINER" php /tmp/bridge_vaultix.php
sleep 1
cleanup(){ docker exec "$CONTAINER" sh -c 'pkill -f bridge_vaultix.php 2>/dev/null || true' >/dev/null 2>&1 || true; }
trap cleanup EXIT

log "1) Nmap TCP completo + versiones + UDP 53"
nmap -sCV -p22,53,80 --reason "$TARGET" | tee "$OUT/01_nmap.txt"
nmap -sU -p53 --reason "$TARGET" | tee -a "$OUT/01_nmap.txt"

log "2) Fuga de zona DNS (AXFR anonimo) via tunel TCP/5353"
dig axfr vaultix.es "@${TARGET}" -p 5353 +noall +answer | tee "$OUT/02_axfr.txt"

log "3) whatweb sobre vhost interno"
whatweb --no-errors -H "Host: $VHOST" "$HTTP/" | tee "$OUT/03_whatweb.txt"

log "4) ffuf: descubrimiento de vhosts (FQDN)"
printf 'vigilis-secure\nwww\nns1\nadmin\ndev\nci\nrepo\nincoming\n' > "$OUT/vhosts.txt"
ffuf -u "$HTTP/" -H 'Host: FUZZ.vaultix.es' -w "$OUT/vhosts.txt" -mc 200 -s | tee "$OUT/04_ffuf_vhosts.txt"

log "5) gobuster vhost (wordlist del sistema)"
gobuster vhost -u "$HTTP/" --domain vaultix.es -w /usr/share/wordlists/dirb/common.txt -t 20 --append-domain 2>/dev/null | grep 'Status: 200' | tee "$OUT/05_gobuster_vhost.txt" || true

log "6) gobuster dir sobre $VHOST"
gobuster dir -u "$HTTP/" -H "Host: $VHOST" -w /usr/share/wordlists/dirb/common.txt -t 20 -q 2>/dev/null | tee "$OUT/06_gobuster_dir.txt" || true

log "7) katana (crawler) + httpx"
katana -u "$HTTP/" -H "Host: $VHOST" -silent -d 2 | tee "$OUT/07_katana.txt" || true
printf '%s\n' "$HTTP/" | httpx -H "Host: $VHOST" -title -status-code -server -silent | tee "$OUT/08_httpx.txt" || true

log "8) curl: confirma pagina del vhost y fuga de credenciales"
curl -s -H "Host: $VHOST" "$HTTP/" | grep -i 'repo credentials' | tee "$OUT/09_leak.txt" || true

log "Recon terminado. Evidencias en: $OUT"
