async function getUser() {
    try {
      let response = await fakeFetchUser(); // imaginary function that returns a promise
      console.log("User:", response);
    } catch (error) {
      console.error("Something went wrong!", error);
    } finally {
      console.log("Finished fetching user.");
    }
  }
  