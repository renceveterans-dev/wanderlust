const itineraryModule = (() => {
	
	    async function getAllPlaceAttractions() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_place_attraction.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {

            	var App = app._instance;
                App.data.placeAttractionList = response.data.data;
                console.log(App.data.placeAttractionList);
                App.ctx.setActivityList();
            }).catch((e) => {
                console.log(e);
            });
        }
        function getAllSpecialTour() {
            axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_special_tour.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
            	var App = app._instance;
                App.data.specialTourList = response.data.data;
               
            }).catch((e) => {
                console.log(e);
            });
        }
        async function getAllPlaceLocation() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_place_location.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                var App = app._instance;
                App.data.placeLocationList = response.data.data;
                App.data.locationPointList = App.data.placeLocationList.filter(location => {
	                return location.label == "location_point";
	            });
                //console.log(placeLocationList);
            }).catch((e) => {
                console.log(e);
            });
        }
        async function getAllHotelClass() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_hotel_class.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
            	var App = app._instance;
                App.data.hotelClassList = response.data.data;
                App.data.hotelClassList.forEach((hotelClass) => {
                    //console.log(hotelClass);
                    let hotel = {};
                    hotel.id = hotelClass.id;
                    hotel.class = hotelClass.description;
                    hotel.rate = parseFloat(hotelClass.rate_per_person);
                    hotel.hotelListStr = hotelClass.hotelList;
                    hotel.hotelList = [];
                    hotel.isAllowed = true;
                    hotel.isEdit = false;
                    hotel.tourCategoryId = hotelClass.tourCategoryId;
                    App.data.itineraryHotelClassList.push(hotel);
                });
            }).catch((e) => {
                console.log(e);
            });
        }
        async function getAllTourInclusions() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_tour_inclusion.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
            	var App = app._instance;
                App.data.tourInclusionList = response.data.data;
				//console.log(App.data.tourInclusionList);
            }).catch((e) => {
                console.log(e);
            });
        }
        async function getAllTourExclusions() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_tour_exclusion.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
            	var App = app._instance;
                App.data.tourExclusionList = response.data.data;
				//console.log(App.data.tourInclusionList);
            }).catch((e) => {
                console.log(e);
            });
        }
        async function getAllTransportationServices() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_transportation_service.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
            	var App = app._instance;
                App.data.transportationServiceList = response.data.data;

            }).catch((e) => {
                console.log(e);
            });
        }

        function getGuestCount(){
            var App = app._instance;
            let adultCount = App.data.itineraryGuestCount.adult;
            let childCount = App.data.itineraryGuestCount.child;
            let infantCount = App.data.itineraryGuestCount.infant;
            return parseInt(adultCount) +  parseInt(childCount) +  parseInt(infantCount);
        }

        async function getTourCategoryList() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_tour_category.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                var App = app._instance;
                App.data.tourCategoryList = response.data.data;
            }).catch((e) => {
                console.log(e);
            });
        }

        async function getQuotation() {   
            const urlParams = new URLSearchParams(window.location.search);
    
            let temp = {};
            temp.id = urlParams.get('id');
            let data = JSON.stringify(temp);
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_get_quotation.php', {
                method: 'POST',
                mode: 'no-cors',
                data: data
            }).then((response) => {
                var App = app._instance;
                App.data.id = urlParams.get('id');

                console.log("retrieving data from quotation. ...");
                let itinerary = response.data.data;
                console.log(itinerary);
                App.data.itineraryData = itinerary;
                App.data.pageTitle = "View Quotation - '" + itinerary.title + "'";
                setPageTitle(itinerary.title);
                App.data.itineraryTitle = itinerary.title;
                App.data.itineraryStartDate = itinerary.startDate;
                App.data.itineraryEndDate = itinerary.endDate;
                App.data.itineraryGuestCount.adult = itinerary.adult;
                App.data.itineraryGuestCount.child = itinerary.child;
                App.data.itineraryGuestCount.infant = itinerary.infant;
                App.data.itineraryCategoryId = itinerary.tourCategoryId;

                App.data.packageNetRate = 0,
                App.data.packagePerPersonRate = 0,
                App.data.itineraryList = App.ctx.convertStringToJson(itinerary.itineraryList);
                App.data.itineraryAdvanceRateList =App.ctx.convertStringToJson(itinerary.itineraryAdvanceRateList);
                App.data.itineraryCount = App.data.itineraryList.length;


                console.log(App.data.itineraryList);
                setTourStartDate(itinerary.startDate);
                setTourEndDate(itinerary.endDate);
                setTourCategoryId(itinerary.tourCategoryId);
                //console.log(App.data.itineraryAdvanceRateList);


            }).catch((e) => {
                console.log(e);
            });
        }
        async function getBooking() {
            const urlParams = new URLSearchParams(window.location.search);
    
            let temp = {};
            temp.id = urlParams.get('id');
            let data = JSON.stringify(temp);
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_get_booking.php', {
                method: 'POST',
                mode: 'no-cors',
                data: data
            }).then((response) => {
                var App = app._instance;
                App.data.id = urlParams.get('id');
                console.log("retrieving data from booking....");
                let itinerary = response.data.data;
                //console.log(itinerary);
                App.data.itineraryData = itinerary;

                App.data.itineraryTitle = itinerary.title;
                setPageTitle(itinerary.title);
                App.data.itineraryDescription = itinerary.description;
                App.data.itineraryStartDate = itinerary.startDate;
                App.data.itineraryEndDate = itinerary.endDate;
                App.data.itineraryGuestName = itinerary.guestName;
                App.data.itineraryGuestCount.adult = itinerary.adult;
                App.data.itineraryGuestCount.child = itinerary.child;
                App.data.itineraryGuestCount.infant = itinerary.infant;
                App.data.itineraryEmail = itinerary.guestEmail;
                App.data.itineraryPhone = itinerary.guestPhone;
                App.data.itineraryCategoryId = itinerary.tourCategoryId;
                App.data.flightArrival = itinerary.flightArrival;
                App.data.flightDeparture = itinerary.flightDeparture;
                App.data.pickupTime = itinerary.pickupTime;
                App.data.dropoffTime = itinerary.dropoffTime;
                App.data.pickupLocation = itinerary.pickupLocation;
                App.data.dropoffLocation = itinerary.dropOffLocation;
                App.data.packageNetRate = itinerary.packageRate;
                App.data.packagePerPersonRate = itinerary.packagePerPersonRate;
                App.data.itineraryInclusion = App.ctx.convertStringToJson(itinerary.itineraryInclusion);
                App.data.itineraryList = App.ctx.convertStringToJson(itinerary.itineraryList);
                App.data.itineraryAdvanceRateList = App.ctx.convertStringToJson(itinerary.itineraryAdvanceRateList);
                App.data.termsOfPaymentList = App.ctx.convertStringToJson(itinerary.termsOfPaymentList);

                App.data.itineraryCount = App.ctx.itineraryList.length;

                App.data.itineraryGuestList = itinerary.guestList;
                App.data.itineraryRemarks = itinerary.remarks;
               
                setTourCategoryId(itinerary.tourCategoryId);
                setTourStartDate(itinerary.startDate);
                setTourEndDate(itinerary.endDate);
                setFlightArrivalDateTime(itinerary.flightArrival);
                setFlightDepartureDateTime(itinerary.flightDeparture);
                setPickupTime(itinerary.pickupTime);
                setDropoffTime(itinerary.dropoffTime);

                App.data.packageItemList = App.ctx.convertStringToJson(itinerary.packageItemList);
                App.data.packageRateTotalAmount = App.ctx.packageItemList.packageRateTotalAmount;
                

                App.data.packageIncome = App.ctx.convertStringToJson(itinerary.packageIncome);
                App.data.transactionReportList = App.ctx.convertStringToJson(itinerary.reports);
                console.log(itinerary);
                console.log(itinerary);

                setupStatementOfAccountBalance(App.data.packageRateTotalAmount);

                
            }).catch((e) => {
                console.log(e);
            });
        }

        async function getBookingItineraryList() {
            const urlParams = new URLSearchParams(window.location.search);
    
            let temp = {};
            temp.id = urlParams.get('id');
            let data = JSON.stringify(temp);
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_get_booking.php', {
                method: 'POST',
                mode: 'no-cors',
                data: data
            }).then((response) => {
                var App = app._instance;
                App.data.id = urlParams.get('id');
                console.log("retrieving itinerary only...");
                let itinerary = response.data.data;
                //console.log(itinerary);
                App.data.itineraryData = itinerary;
                App.data.itineraryList = App.ctx.convertStringToJson(itinerary.itineraryList);

            }).catch((e) => {
                console.log(e);
            });
        }

        async function getQuotationItineraryList() {
            const urlParams = new URLSearchParams(window.location.search);
    
            let temp = {};
            temp.id = urlParams.get('id');
            let data = JSON.stringify(temp);
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_get_quotation.php', {
                method: 'POST',
                mode: 'no-cors',
                data: data
            }).then((response) => {
                var App = app._instance;
                App.data.id = urlParams.get('id');
                console.log("retrieving itinerary only...");
                let itinerary = response.data.data;
                //console.log(itinerary);
                App.data.itineraryData = itinerary;
                App.data.itineraryList = App.ctx.convertStringToJson(itinerary.itineraryList);

            }).catch((e) => {
                console.log(e);
            });
        }
        //Cebu, Bohol, Cebu-Bohol, Palawan
        async function getTourCategoryList() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_tour_category.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                var App = app._instance;
               App.data.tourCategoryList = response.data.data;
               //console.log(App.data.tourCategoryList);
            }).catch((e) => {
                console.log(e);
            });
        }

        async function getTourTypeList() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_tour_type.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                 var App = app._instance;
                //console.log(response.data.data);
                App.data.tourTypeList = response.data.data;
            }).catch((e) => {
                console.log(e);
            });
        }
	return {
         getQuotationItineraryList:getQuotationItineraryList,
         getTourTypeList: getTourTypeList,
         getTourCategoryList: getTourCategoryList,
         getBooking: getBooking,
         getBookingItineraryList: getBookingItineraryList,
         getQuotation: getQuotation,
         getGuestCount: getGuestCount,
         getTourCategoryList:  getTourCategoryList,
		 getAllPlaceAttractions: getAllPlaceAttractions,
		 getAllSpecialTour: getAllSpecialTour,
	     getAllPlaceLocation: getAllPlaceLocation,
		 getAllHotelClass:  getAllHotelClass,
	     getAllTourInclusions: getAllTourInclusions,
		 getAllTransportationServices: getAllTransportationServices,
	}
})();


function setPageTitle(value) {
    $(".header-subtitle").html(value);
    document.title = value;
}