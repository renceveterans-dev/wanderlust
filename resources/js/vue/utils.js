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

const u = (() => {
	return {

    getTemplate(path) {
			/* USE TO RETREIVE TEMPLATE FROM THE COMPONENTS */
			var resultVal = "";
			var templatePath = window.location.origin + path;
			$.ajax({
				type : 'GET',
				url : templatePath,
				async : false,
				contentType : 'application/json',
				success : function(response) {
					resultVal = response;
				}
			});
			return resultVal;
		},
	}
})();