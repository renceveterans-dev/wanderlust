
 const { createApp } = Vue

 var app = createApp({
 	created(){

 	},
 	mounted() {
 		this.getAllPlaceLocation()
	 },
  	methods: {
		async getAllPlaceLocation() {
            await apiAgent.get('api_getall_place_location.php')
            .then((response) => {
                if (response.data && response.data.data) {
                    console.log(response.data.data);
                    this.placeLocationList = response.data.data;
                }
            }).catch((e) => {
                console.error("Locations Fetch Error: ", e);
            });
        },
	},
    data() {
      	return {
      	    page : "Place location",
      		pageTitle: "Place location",
      		placeLocationList : []

      	}
    },
    components: {
	
	}
  });



$(document).ready(function() {
	 //var select2-container  = document.querySelector('.select2-container');
	$(".select2-container").css("display", "block");

	$("#selectTourCategory").on("select2:select", function (e) { 
      var select_val = $(e.currentTarget).find(':selected').val();
      app._instance.data.currentTour.categoryId = select_val;  
 		console.log(app._instance.data.currentTour.categoryId);
    });


    $("#selectTourType").on("select2:select", function (e) { 
      var select_val = $(e.currentTarget).find(':selected').val();
      app._instance.data.currentTour.tourTypeId = select_val;  
      console.log(app._instance.data.currentTour.tourTypeId);
      
    });

	
});

function closeUpdatePackageDialog(){
	$('#updatePackageDialog').modal('hide');
}

function openUpdatePackageDialog(){
	$('#updatePackageDialog').modal('show');
}

function closeCreatePackageDialog(){
	$('#createPackageDialog').modal('hide');
}
