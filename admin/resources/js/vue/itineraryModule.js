// =========================================================================
// 1. GLOBAL MULTI-SERVER ENVIRONMENT DETECTOR (Place outside/above the module)
// =========================================================================
const IS_LOCAL_ENV = window.location.hostname === 'localhost';

// Base directory layout configuration selector
const apiAgent = axios.create({
    baseURL: IS_LOCAL_ENV 
        ? HOME_PATH_LOCAL  // Update with your local subfolder path
        : HOME_PATH_PROD   // Falls back safely to current domain on production live server
});

// =========================================================================
// 2. REFACTORED ITINERARY MODULE 
// =========================================================================
const itineraryModule = (() => {
    
        async function getAllPlaceAttractions() {
            // Replaced raw axios with configured apiAgent instance mapping
            await apiAgent.get('api_getall_place_attraction.php')
            .then((response) => {
                var App = app._instance;
                App.data.placeAttractionList = response.data.data;
                console.log(App.data.placeAttractionList);
                App.ctx.setActivityList();
            }).catch((e) => console.error(e));
        }

        function getAllSpecialTour() {
            apiAgent.get('api_getall_special_tour.php')
            .then((response) => {
                var App = app._instance;
                App.data.specialTourList = response.data.data;
            }).catch((e) => console.error(e));
        }

        async function getAllPlaceLocation() {
            await apiAgent.get('api_getall_place_location.php')
            .then((response) => {
                var App = app._instance;
                App.data.placeLocationList = response.data.data;
                App.data.locationPointList = App.data.placeLocationList.filter(location => {
                    return location.label == "location_point";
                });
            }).catch((e) => console.error(e));
        }

        async function getAllHotelClass() {
            await apiAgent.get('api_getall_hotel_class.php')
            .then((response) => {
                var App = app._instance;
                App.data.hotelClassList = response.data.data;
                App.data.hotelClassList.forEach((hotelClass) => {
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
            }).catch((e) => console.error(e));
        }

        async function getAllTourInclusions() {
            await apiAgent.get(`api_getall_tour_inclusion_details.php?all=true`)
            .then((response) => {
                var App = app._instance;
                App.data.tourInclusionList = response.data.data;
            }).catch((e) => console.error(e));
        }

        async function getAllTourExclusions() {
            await apiAgent.get('api_getall_tour_exclusion.php')
            .then((response) => {
                var App = app._instance;
                App.data.tourExclusionList = response.data.data;
            }).catch((e) => console.error(e));
        }

        async function getAllTransportationServices() {
            await apiAgent.get('api_getall_transportation_service.php')
            .then((response) => {
                var App = app._instance;
                App.data.transportationServiceList = response.data.data;
            }).catch((e) => console.error(e));
        }

        function getGuestCount(){
            var App = app._instance;
            let adultCount = App.data.itineraryGuestCount.adult;
            let childCount = App.data.itineraryGuestCount.child;
            let infantCount = App.data.itineraryGuestCount.infant;
            return parseInt(adultCount) + parseInt(childCount) + parseInt(infantCount);
        }

        async function getTourCategoryList() {
            await apiAgent.get('api_getall_tour_category.php')
            .then((response) => {
                var App = app._instance;
                App.data.tourCategoryList = response.data.data;
            }).catch((e) => console.error(e));
        }

        async function getQuotation() {   
            const urlParams = new URLSearchParams(window.location.search);
            let temp = { id: urlParams.get('id') };
            
            // Notice: apiAgent.post cleanly accepts payloads without manual stringify configurations
            await apiAgent.post('api_get_quotation.php', temp)
            .then((response) => {
                var App = app._instance;
                App.data.id = urlParams.get('id');

                console.log("retrieving data from quotation. ...");
                let itinerary = response.data.data;
                App.data.itineraryData = itinerary;
                App.data.pageTitle = (itinerary.tourCategoryId == 24 ? "View Flight Quotation" : "View Quotation - '") + itinerary.title + "'";
                setPageTitle(itinerary.title);
                App.data.itineraryTitle = itinerary.title;
                App.data.itineraryStartDate = itinerary.startDate;
                App.data.itineraryEndDate = itinerary.endDate;
                App.data.itineraryGuestCount.adult = itinerary.adult;
                App.data.itineraryGuestCount.child = itinerary.child;
                App.data.itineraryGuestCount.infant = itinerary.infant;
                App.data.itineraryCategoryId = itinerary.tourCategoryId;

                App.data.packageNetRate = 0;
                App.data.packagePerPersonRate = 0;
                App.data.itineraryList = App.ctx.convertStringToJson(itinerary.itineraryList);
                App.data.itineraryAdvanceRateList = App.ctx.convertStringToJson(itinerary.itineraryAdvanceRateList);
                App.data.itineraryCount = App.data.itineraryList.length;

                setTourStartDate(itinerary.startDate);
                setTourEndDate(itinerary.endDate);
                setTourCategoryId(itinerary.tourCategoryId);
            }).catch((e) => console.error(e));
        }

        async function getBooking() {
            const urlParams = new URLSearchParams(window.location.search);
            let temp = { id: urlParams.get('id') };
            
            await apiAgent.post('api_get_booking.php', temp)
            .then((response) => {
                var App = app._instance;
                App.data.id = urlParams.get('id');
                console.log("retrieving data from booking....");
                let itinerary = response.data.data;
                
                App.data.itineraryData = itinerary;
                App.data.itineraryTitle = itinerary.title;
                setPageTitle(itinerary.title);
                App.data.itineraryDescription = itinerary.description;
                App.data.itineraryBookingReference = itinerary.bookingReference;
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

                try {
                    if (itinerary && itinerary.guestList) {
                        App.data.itineraryGuestList = App.ctx.convertStringToJson(itinerary.guestList);
                    } else {
                        App.data.itineraryGuestList = [];
                    }
                } catch (error) {
                    console.error("Invalid guest list JSON:", error);
                    App.data.itineraryGuestList = [];
                }
                App.data.itineraryRemarks = itinerary.remarks;
                 
                setTimeout( ()=>{
                    setTourCategoryId(itinerary.tourCategoryId);
                    setTourStartDate(itinerary.startDate);
                    setTourEndDate(itinerary.endDate);
                    setFlightArrivalDateTime(itinerary.flightArrival);
                    setFlightDepartureDateTime(itinerary.flightDeparture);
                    setPickupTime(itinerary.pickupTime);
                    setDropoffTime(itinerary.dropoffTime);
                }, 500);

                App.data.packageItemList = App.ctx.convertStringToJson(itinerary.packageItemList);
                App.data.packageRateTotalAmount = Number(App.ctx.packageItemList.packageRateTotalAmount.toFixed(2));
                
                App.data.packageIncome = App.ctx.convertStringToJson(itinerary.packageIncome+"");
                App.data.transactionReportList = App.ctx.convertStringToJson(itinerary.reports);

                setupStatementOfAccountBalance(App.data.packageRateTotalAmount);
            }).catch((e) => console.error(e));
        }

        async function getBookingItineraryList() {
            const urlParams = new URLSearchParams(window.location.search);
            let temp = { id: urlParams.get('id') };
            
            await apiAgent.post('api_get_booking.php', temp)
            .then((response) => {
                var App = app._instance;
                App.data.id = urlParams.get('id');
                let itinerary = response.data.data;
                App.data.itineraryData = itinerary;
                App.data.itineraryList = App.ctx.convertStringToJson(itinerary.itineraryList);
            }).catch((e) => console.error(e));
        }

        async function getQuotationItineraryList() {
            const urlParams = new URLSearchParams(window.location.search);
            let temp = { id: urlParams.get('id') };
            
            await apiAgent.post('api_get_quotation.php', temp)
            .then((response) => {
                var App = app._instance;
                App.data.id = urlParams.get('id');
                let itinerary = response.data.data;
                App.data.itineraryData = itinerary;
                App.data.itineraryList = App.ctx.convertStringToJson(itinerary.itineraryList);
            }).catch((e) => console.error(e));
        }

        async function getTourTypeList() {
            await apiAgent.get('api_getall_tour_type.php')
            .then((response) => {
                var App = app._instance;
                App.data.tourTypeList = response.data.data;
            }).catch((e) => console.error(e));
        }

        async function getAirportList() {
            await apiAgent.get('api_getall_airport_list.php')
            .then((response) => {
                 var App = app._instance;
                App.data.airportList = response.data.data;
            }).catch((e) => console.error(e));
        }

        
    return {
         getQuotationItineraryList: getQuotationItineraryList,
         getTourTypeList: getTourTypeList,
         getTourCategoryList: getTourCategoryList,
         getBooking: getBooking,
         getBookingItineraryList: getBookingItineraryList,
         getQuotation: getQuotation,
         getGuestCount: getGuestCount,
         getAllPlaceAttractions: getAllPlaceAttractions,
         getAllSpecialTour: getAllSpecialTour,
         getAllPlaceLocation: getAllPlaceLocation,
         getAllHotelClass: getAllHotelClass,
         getAllTourInclusions: getAllTourInclusions,
         getAllTransportationServices: getAllTransportationServices,
         getAirportList: getAirportList
    }
})();

function setPageTitle(value) {
    $(".header-subtitle").html(value);
    document.title = value;
}