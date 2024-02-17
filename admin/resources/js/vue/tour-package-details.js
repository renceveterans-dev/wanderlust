
 const { createApp } = Vue

 var app = createApp({
 	created(){
 		// this.getTourPackageList(),
 		// this.getTotalPageSize("Day Tour")

 	},
 	mounted() {
 		this.initiliaze(),
 		this.getTourType(),
 		this.getTourCategory()
	 },
  	methods: {
  		initiliaze(){

  			const urlParams = new URLSearchParams(window.location.search);
  			this.tourId = urlParams.get('id');
			this.pageTitle = urlParams.get('title');
			this.getCurrentTourPackage();

  		},
  		getCurrentTourPackage() {
  			axios('https://tours.wanderlustphtravel.com/admin/rest/api_get_tour_package.php?id='+this.tourId, {
				method: 'GET',
				mode: 'no-cors',
			}).then((response) => {
				this.currentTour = response.data.data;
				this.tourType =  this.getTourCategoryById(this.currentTour.tourTypeId)
				this.categoryType =  this.getTourCategoryById(this.currentTour.categoryId);
				this.duration = this.currentTour.duration;
				this.tourTitle = this.currentTour.title;
				console.log(this.currentTour);
			}).catch((e) => {
				console.log(e);
			});
  		},
  		async getTourType() {
  			await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_tour_type.php', {
				method: 'GET',
				mode: 'no-cors',
			}).then((response) => {
				this.tourTypeList = response.data.data;
			}).catch((e) => {
				console.log(e);
			});
  		},
  		getTourTypeById(id) {
  			let description = "";
  			let tourTypeArr = [];
  			if(this.tourTypeList.length == 0 ){
  				return "";
  			}
  			tourTypeArr = this.tourTypeList.filter(tourType => tourType.id == id );
  			description = tourTypeArr[0].description;
  			return description;
  		},
  		getTourCategory() {
  			axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_tour_category.php', {
				method: 'GET',
				mode: 'no-cors',
			}).then((response) => {
				this.tourCategoryList = response.data.data;
			}).catch((e) => {
				console.log(e);
			});
  		},
  		getTourCategoryById(id) {
  			let description = "";
  			let tourCartegoryArr = [];
  			if(this.tourCategoryList.length == 0){
  				return "";
  			}
  			tourCartegoryArr = this.tourCategoryList.filter(tourCategory => tourCategory.id == id );
  			description = tourCartegoryArr[0].description;
  			return description; 
  		},
  		async createTourPackage() {
  			await axios('https://tours.wanderlustphtravel.com/admin/rest/api_create_tour_package.php', {
				method: 'POST',
				mode: 'no-cors',
				data: {
					id: 5,
					title: "mama"
				}
			}).then((response) => {
				closeCreatePackageDialog();
				this.getTourPackageList();
				console.log(response);
			}).catch((e) => {
				console.log(e);
			});
  		},
  		updatePackageDetails() {
  			let packageDetails = {};
  			packageDetails.id = this.tourId;
  			packageDetails.title = this.tourTitle;
  			packageDetails.tourTypeId = this.tourTypeId;
  			packageDetails.cancellation = this.tourCancellation;
  			packageDetails.description= this.tourDescription;
  			packageDetails.notes = this.tourNotes;

  			let body = JSON.stringify(packageDetails);
  			axios('https://tours.wanderlustphtravel.com/admin/rest/api_update_tour_package_details.php', {
				method: 'POST',
				mode: 'no-cors',
				data: body
			}).then((response) => {
				console.log(response);
				showToastPosition('top-right');
			}).catch((e) => {
				console.log(e);
			});
  		},
  		updatePackageRates() {
  			let package = {};
  			package.rates = this.tourRates;
  			package.tourId = this.tourId;
  			let body = JSON.stringify(package);
  			console.log(body );
  			axios('https://tours.wanderlustphtravel.com/admin/rest/api_update_tour_rates.php', {
				method: 'POST',
				mode: 'no-cors',
				data: body
			}).then((response) => {
				console.log(response);
				showToastPosition('top-right');
			}).catch((e) => {
				console.log(e);
			});
  		},
	  	getTourList() {
	  		return TOUR_LIST;
	  	},
  		getTourTypeList() {
	  		return TOUR_TYPE;
	  	},
	  	getTotalPageSize(value) {
	  		let tourItems = TOUR_LIST.tourItems;
	  		let tourArr = tourItems.filter(tour => tour.tourType == value );
	  		let totalPageCount = Math.ceil(tourArr.length /3);
	  		return totalPageCount;
	  	},
	  	getByTourType(value) {

			let tourItems = TOUR_LIST.tourItems;
	  		let tourArr = tourItems.filter(tour => tour.tourType == value );
	  		let tourCategoryArr = [];
	  		let tourGroup = [];
	  		tourArr.forEach((tourItem, index) => {

	  			tourGroup.push(tourItem);
	  			if(tourGroup.length == 3){
	  				tourCategoryArr.push(tourGroup);
	  				tourGroup = [];
	  			}

	  			if(index == tourArr.length -1 && tourGroup.length != 0){
	  				tourCategoryArr.push(tourGroup);
	  			}
			});

	  		console.log(tourCategoryArr);
	  		return tourCategoryArr;
	  	},
	  	onTourTypeChange(item){
	  		console.log(item);
	  		this.currentTour.tourTypeId = item.src;
		    console.log(a);
	  	},
	  	onTourCategoryChange(item){
	  		console.log(item);
	  		this.currentTour.categoryId = item.src;
		    console.log(a);
	  	},
	  	viewTourPackage(item){
			console.log(item);
	  		window.location = 'tour-package-details.html';
	  	},
	  	getTourUrl(filename){
	  		var pathArray = window.location.pathname.split( '/' );
	  		let base = window.location.origin;
	  		let base_url = this.getHomePath();
	  		let tourUrl = base_url+"tours/"+filename;
	  		return tourUrl;
	  	},
  		getTourUrl(filename){
	  		var pathArray = window.location.pathname.split( '/' );
	  		let base = window.location.origin;
	  		let base_url = this.getHomePath();
	  		let tourUrl = base_url+"tours/"+filename;
	  		return tourUrl;
	  	},
	  	getBaseUrl(){
	  	
	  		let base_url = this.getHomePath();

	  		return base_url;
	  	},
	  	getHomePath(){
  			let base = window.location.origin;
	  		return this.isProd() ? HOME_PATH_PROD : base+HOME_PATH_LOCAL;
	  	},
	  	isProd(){
	  		return IS_PRODUCTION;
	  	},
	  	isActive(index){
	  		console.log("index: "+index);
	  		return index == 0 ? "active" : "";
	  	},
	  	getPersonCount(){
	  		if(this.personCount >= this.maxGroupCount){
	  			return;
	  		}
	  		this.personCount = this.personCount+1;
	  		console.log(this.personCount );
	  		return this.personCount;
	  	}
	},
    data() {
      	return {
      		tourId: null,
      	    page : "Packages",
      		pageTitle: "Packages",
      		currentTour: null,
      		tourType: "",
      		tourCategory: "",
      		duration: "",
      		tourPackageList: [],
      		tourCategoryList: [],
      		tourTypeList: [],
      		tourTitle: "",
      		maxGroupCount: 12,
      		personCount: 0,
      		tourRates:  [  
 					{ "guestCount":12, "rate": 840},
 					{ "guestCount":11, "rate": 870},
 					{ "guestCount":10, "rate": 920},
 					{ "guestCount":9, "rate": 980},
 					{ "guestCount":8, "rate": 1040},
 					{ "guestCount":7, "rate": 1130},
 					{ "guestCount":6, "rate": 1250},
 					{ "guestCount":5, "rate": 1310},
 					{ "guestCount":4, "rate": 1530},
 					{ "guestCount":3, "rate": 1890},
 					{ "guestCount":2, "rate": 2370}
 			],
 			tourDescription: ";sdsdjsdhsjdhjshdjskjhjhere",
 			tourNotes: ";sdsdjsdhsjdhjshdjskjhjhere",
      		sample: null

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
