//Utilities 
//2024


/*Save Sessions*/
class Session extends Map {
    set(id, value) {
        if (typeof value === 'object') value = JSON.stringify(value);
        sessionStorage.setItem(id, value);
    }

    get(id) {
       console.log(id);
        var value = {};
        var item = sessionStorage.getItem(id);
        try {
          value = JSON.parse(item.replace("\\", ""));
          return value;
        } catch (e) {
            return value;
        }
    }
/*
    saveSession(obj) {
      sessionStorage.setItem("myObj", JSON.stringify(obj));
      return true;
    }

    getSession() {
      var obj = {};
      if (typeof sessionStorage.myObj !== "undefined") {
        obj = JSON.parse(sessionStorage.myObj);
      }
      return obj;
    }*/
}


class Location {



  error(err) {
    console.warn(`ERROR(${err.code}): ${err.message}`);
  }

  success(pos) {
    const crd = pos.coords;

    console.log("Your current position is:");
    console.log(`Latitude : ${crd.latitude}`);
    console.log(`Longitude: ${crd.longitude}`);
    console.log(`More or less ${crd.accuracy} meters.`);
  }

  getCurrentPosition(){

    const options = {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
    };

    navigator.geolocation.getCurrentPosition(success, error, options);

  }

}

