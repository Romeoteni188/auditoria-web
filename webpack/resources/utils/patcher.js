const patcher = {

  handle(e) {
    if (e.response) {
      console.log("Error Handling");
      if (e.response.status == "419") {
        console.info("419 handled");
        window.location.reload();
      }
    }

  },
  async check(vm) {
    try {
      const response = await API.users.auth();
      vm.$root.$emit("update_user", response.data);
    } catch (e) {
      console.info("Not Checked");

    }
  },
}

export default patcher;
