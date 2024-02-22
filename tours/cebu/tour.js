
 const { createApp } = Vue

 const TOUR_ID = "01";

 var app = createApp({
 	created(){
 		this.getTourList();
 		this.getTourByFilename();
 		this.test();
 		this.getTourByTourType("Day Tour");
 		this.getSuggestedTourSet();

 		
 	},
 	mounted() {
 		
	 },
  	methods: {
	  	getTourList() {
	  		this.tourList = TOUR_LIST;
	  		return this.tourList;
	  	},
	  	getSuggestedTourSet(){
	  		let shuffled = this.tourList.tourItems
			    .map(value => ({ value, sort: Math.random() }))
			    .sort((a, b) => a.sort - b.sort)
			    .map(({ value }) => value);
			shuffled.slice(0, 6);
			console.log(shuffled);
			return shuffled.slice(0, 6);
	  	},
	  	getTotalPageSize(value) {
	  		let tourItems = TOUR_LIST.tourItems;
	  		let tourArr = tourItems.filter(tour => tour.tourType == value );
	  		let totalPageCount = Math.ceil(tourArr.length /3);
	  		return totalPageCount;
	  	},
	  	getTourByTourType(value) {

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
			});
	  		return tourCategoryArr;
	  	},
	  	getTourByTourId(value) {

	  		let tourItems = TOUR_LIST.tourItems;
	  		let tourArr = tourItems.filter(tour => tour.id == value );
	  		console.log(tourArr);
	  		return tourArr[0];
	  	},
	  	getFilename(){
	  		var filename = location.pathname.substring(location.pathname.lastIndexOf('/')+1);
	  		console.log("filename: "+filename);
			return filename;
	  	},
	  	getTourByFilename() {
	  		let filename = this.getFilename();
	  		let tourItems = TOUR_LIST.tourItems;
	  		let tourArr = tourItems.filter(tour => tour.filename == filename);
	  		this.currentTour = tourArr[0];
	  		return this.currentTour;
	  	},
	  	getTitle(){
	  		return this.currentTour.tourType+": "+ this.currentTour.title;
	  	},
	  	getDescription(){
		    return this.currentTour.description;
	  	},
	  	getCover(){
	  		var pathArray = window.location.pathname.split( '/' );
	  		let base = window.location.origin;
	  		let base_url = this.getHomePath();
	  		let coverpath = base_url+"/"+this.currentTour.cover;
	  		console.log("cover: "+coverpath);
	  		return coverpath;
	  	},
	  	getImageUrl(image){
	  		var pathArray = window.location.pathname.split( '/' );
	  		let base = window.location.origin;
	  		let base_url = this.getHomePath();
	  		let image_path = base_url+"/resources/images/"+image;
	  		console.log("image_path: "+image_path);
	  		return coverpath;
	  	},
	  	getTourUrl(filename){
	  		var pathArray = window.location.pathname.split( '/' );
	  		let base = window.location.origin;
	  		let base_url = this.getHomePath();
	  		let tourUrl = base_url+"tours/"+filename;
	  		console.log("tourUrl: "+tourUrl);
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
	  	test(){

	  		var z = location.pathname.substring(location.pathname.lastIndexOf('/')+1);
	  		var base_url = window.location.origin;
			// "http://stackoverflow.com"
			var host = window.location.host;
			// stackoverflow.com
			var pathArray = window.location.pathname.split( '/' );
			// ["", "questions", "21246818", "how-to-get-the-base-url-in-javascript"]
			//alert(z+"\nBase: "+base_url+"\nHost"+host+"\npathArray: "+pathArray[0]+"\n"+this.getCover());
	  	}
	},
    data() {
      	return {
      		tourList : null,
      		currentTour : null,
	        message: 'Hello Good Morning!',
	        webpageTitle : 'Tours by WanderlustPh Travel Deals',
	        mainPhonenumber: '+630860449723',
      	}
    },
    components: {
	
	}
  });
