
 const { createApp } = Vue

 var app = createApp({
 	created(){
 		this.getPackageList();
 		this.getTotalPageSize("Day Tour");
 	},
 	mounted() {
 		
	 },
  	methods: {
  		getPackageList() {

			axios.defaults.withCredentials = false;
	  		axios.defaults.headers.common['Access-Control-Allow-Origin'] = '*';
	 		axios.get(`https://tours.wanderlustphtravel.com/rest/api_get_tour_package.php`,{
	 			headers: {'Content-Type':'application/json',
                    'Access-Control-Allow-Origin':'*',
                    'Access-Control-Allow-Methods':'POST,PATCH,OPTIONS'}, 
	 		 	crossdomain: false 
	 		 }).then((result)=>{
	 		 	this.tourPackageList = result.data;
	      	}).catch((error)=>{
	        	console.log("Error",error);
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
	  	}


	},
    data() {
      	return {
      	    page : "Packages",
      		pageTitle: "Packages",
      		tourPackageList: []
      	}
    },
    components: {
	
	}
  });

