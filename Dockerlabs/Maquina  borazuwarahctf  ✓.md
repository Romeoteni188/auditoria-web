## maquina  borazuwarahctf  **✓**

escanear puertos 

```bash
sudo bash /bin/nmapA.sh 172.17.0.2
```

![[images/Pasted image 20250124184239.png]]

## Página Web (Puerto 80)
Al ver que aloja un servidor web, nos dirigimos a él poniendo en el buscador la ip que en este caso sería `172.17.0.2`. Observamos que en dicho servidor web, hay una imagen de un kinder sorpresa, probamos a descargar la imagen con `Click Derecho -> Guardar imagen como`.

![[Pasted image 20250124185050.png]]
Para ver el contenido del archivo usaremos el comando `cat secreto.txt` y observamos lo siguiente:
![[images/Pasted image 20250124185201.png]]
Lo cual nos da una pista. Atendiendo a intentamos buscar más información dentro de esta imagen como son los metadatos de está usando la herramienta `exiftool`, por lo cual usando el comando `exiftool imagen.jpeg` nos reporta lo siguiente:
![[images/Pasted image 20250124185526.png]]

Se observa el nombre del usuaior borazuwarah

## Hydra

[](https://github.com/Trr0r/WriteUps/blob/main/DockerLabs/Bozaruwarahctf.md#hydra
Una vez conocemos el posible usuario aplicamos un ataque de fuerza fruta al puerto 22 (ssh) con hydra con el siguiente comando: `hydra -l borazuwarah -P /usr/share/wordlists/rockyou.txt ssh://172.17.0.2`.  
`-h` ⮞ dirección IP de la máquina victima  
`-u` ⮞ nombre del posible usuario (borazuwarah)
`-P` ⮞ ruta del rockyou. Para descargar el diccionari

```bash
hydra -l borazuwarah -P /usr/share/wordlists/rockyou.txt ssh://172.17.0.2
```

![[images/Pasted image 20250124193656.png]]
![[Pasted image 20250124195036.png]]
somos root
