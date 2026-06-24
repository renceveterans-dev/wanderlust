

app.component('location-search',{
 	template: '\
 	<div class="form-group">\
 		<label> {{ placeholder }} </label>\
 		<div class="search-wrapper">\
 			<div class="input-group mb-2 mr-sm-2">\
 				<div class="input-group-prepend">\
 					<div class="input-group-text">\
 						<li class="fa fa-location-arrow"></li>\
 					</div>\
 				</div> \
 			<input\
 				v-model="location"\
 				@input="onInput($event)"\
				@keydown.enter.prevent="searchPlaces($event.target.value)"\
				@keydown.tab.prevent="searchPlaces($event.target.value)"\
				type="text"\
 				class="form-control"\
 				id="location-searcn"\
 				:placeholder="placeholder">\
 			</div>\
 			<div v-if="showPlacesResults" class="search-results">\
 				<div v-if="searchPlacesResults">\
 					<ul>\
 						<li v-for="item in searchPlacesResults"> \
 							<div @click="selectPlace(item.main_text)">\
 							{{ item.main_text }}\
 							</div>\
 						</li> \
 					</ul>\
 				</div>\
 				<div v-else>\
 					<ul>\
 						<li>No search results</li>\
 					</ul>\
 				</div>\
 			</div>\
 		</div>\
 	</div>',

	props: {
        placeholder: {
            type: String
        },
        mode: {
        	type: String
        },
        itinerary: {
        	type: Array
        }

    },
    mounted: function(){
        console.log("location-input mounteed.");
        console.log("placeholder: "+this.placeholder);
        console.log("itinerary: "+this.itinerary);

    },
    created: function(){
        console.log("location-input created.");
         console.log("placeholder: "+this.placeholder);

    },
   data: function() {
      return {
        searchPlacesResults: null,
	   	location: null,
	    showPlacesResults: false,
      }
   },
   methods:{
	   	onInput(event){
	   	  	this.location = event.target.value;
	   	  	this.$emit('on-type',this.location);
	   	},
      	requestPlaces(){
	  		axios.defaults.withCredentials = false;
	 		axios.get(`https://transport.wanderlustphtravel.com/rest/api_location.php?ServiceType=SEARCH_ADDRESS&input=`+this.location,{
	 			headers: {
	                    "Content-Type": "application/json",
	                }, 

	 		 	crossdomain: true }).then((result)=>{
	 		 	this.searchPlacesResults = result.data.predictions;
	        	console.log("result",result);
	      	}).catch((error)=>{
	        console.log("Error",error);
	      	});
	  	},
	  	searchPlaces(value){
	  		this.showPlacesResults = true;
	  		this.location = value;
	  		this.requestPlaces();
	  		console.log(value);
	  	},
	  	selectPlace(value){
	  		this.$emit('selected-place', value);
	  		this.location = value;
	  		this.showPlacesResults = false;
	  	}
   }
});


		// <div class="form-group">
		//  	<label for="example-name">Pickup Location</label>
		//  	<div class="search-wrapper">
		//  		<div class="input-group mb-2 mr-sm-2">
  //                   <div class="input-group-prepend">
  //                       <div class="input-group-text"><li class="fa fa-location-arrow"></li></div>
  //                   </div>
  //                  <input 
  //                  	:value="pickupLocation"
		// 	        @keydown.enter.prevent="searchPlaces($event.target.value)" 
		// 	        @keydown.tab.prevent="searchPlaces($event.target.value)"type="text" class="form-control" id="pickup-location" 

		// 	       placeholder="Pickup Location">
                
  //               </div>
  //               <div v-if="showPlacesResults" class="search-results">
  //               	<div v-if="searchPlacesResults">
  //               		<ul>
  //                      		<li  v-for="item in searchPlacesResults">
  //                      			<div @click="selectPlace(item.main_text)">{{ item.main_text }}
                       				
  //                      			</div>

  //                      		 </li>
                       		
  //                      	</ul>
  //               	</div>
  //               	 <div v-else>
  //               	 	<ul>
  //                      		<li>No search results</li>
  //                      	</ul>
  //                      </div>
                   	
  //              </div>
              
		//  	</div>
  //       </div>