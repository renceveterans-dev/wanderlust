const { createApp } = Vue

var app = createApp({
    created() {
       
    },
    mounted() {
        this.initiliaze();

    },
    methods: {
       
        initiliaze() {
            this.getAllPlaceAttractions();
            this.getAllPlaceLocation();
            this.getAllTransportationServices();
            this.getAllTourInclusions();
            this.getAllHotelClass();
            this.getDatePickersInitialized();
            this.getAllSpecialTour();
            this.getQuotation();

            initPackageRate();
        },
        async getQuotation() {

            const urlParams = new URLSearchParams(window.location.search);
            this.id = urlParams.get('id');

            let temp = {};
            temp.id = this.id;
            let data = JSON.stringify(temp);
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_get_quotation.php', {
                method: 'POST',
                mode: 'no-cors',
                data: data
            }).then((response) => {
                console.log("retrieving data from quotation. ...");


                let itinerary = response.data.data;
                console.log(itinerary);

                this.pageTitle = "View Itinerary - '" + itinerary.title + "'";

                this.itineraryTitle = itinerary.title;
                this.itineraryStartDate = itinerary.startDate;
                this.itineraryEndDate = itinerary.endDate;
                this.itineraryGuestCount.adult = itinerary.adult;
                this.itineraryGuestCount.child = itinerary.child;
                this.itineraryGuestCount.infant = itinerary.infant;
                this.packageNetRate = 0,
                this.packagePerPersonRate = 0,
                this.itineraryList = this.convertStringToJson(itinerary.itineraryList);
                this.itineraryAdvanceRateList = this.convertStringToJson(itinerary.itineraryAdvanceRateList);
                this.itineraryCount = this.itineraryList.length;


                console.log(this.itineraryList);
                setTourStartDate(itinerary.startDate);
                setTourEndDate(itinerary.endDate);
                console.log( this.itineraryAdvanceRateList);


            }).catch((e) => {
                console.log(e);
            });
        },

        async getAllPlaceAttractions() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_place_attraction.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                this.placeAttractionList = response.data.data;
                this.setActivityList();
            }).catch((e) => {
                console.log(e);
            });
        },
        async getAllSpecialTour() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_special_tour.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                this.specialTourList = response.data.data;
                console.log(this.specialTourList);
            }).catch((e) => {
                console.log(e);
            });
        },
        async getAllPlaceLocation() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_place_location.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                console.log(response.data.data);
                this.placeLocationList = response.data.data;
                this.locationPointList = this.getAllLocationPoints();
                //console.log(placeLocationList);
            }).catch((e) => {
                console.log(e);
            });
        },
        async getAllHotelClass() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_hotel_class.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                this.hotelClassList = response.data.data;
               // console.log(this.hotelClassList);
            }).catch((e) => {
                console.log(e);
            });
        },
        async getAllTourInclusions() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_tour_inclusion.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                this.tourInclusionList = response.data.data;

            }).catch((e) => {
                console.log(e);
            });
        },
        async getAllTransportationServices() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_transportation_service.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                this.transportationServiceList = response.data.data;

            }).catch((e) => {
                console.log(e);
            });
        },
        getGuestCount(){
            return parseInt(this.itineraryGuestCount.adult) + parseInt(this.itineraryGuestCount.child) + parseInt(this.itineraryGuestCount.infant);
        },
        getFilteredTransportationServiceList() {

            let filteredTransportationServiceList = this.transportationServiceList
                .filter(transpo => {

                    if (this.getGuestCount() <= 3) {
                        return transpo.vehicle_type == "Car";
                    } else
                    if (this.getGuestCount() >= 4 && this.getGuestCount() <= 5) {
                        return transpo.vehicle_type == "SUV";
                    } else
                    if (this.getGuestCount() >= 6 && this.getGuestCount() <= 12) {
                        return transpo.vehicle_type == "Van";
                    }else 
                    if (this.getGuestCount() >= 13 && this.getGuestCount() <= 14) {
                        return transpo.vehicle_type == "Van" || transpo.vehicle_type == "Car";
                    }else 
                    if (this.getGuestCount() >= 15 && this.getGuestCount() <= 17) {
                        return transpo.vehicle_type == "Van" || transpo.vehicle_type == "SUV";
                    }else
                    if (this.getGuestCount() >= 18 && this.getGuestCount() <= 22) {
                        return transpo.vehicle_type == "Van" || transpo.vehicle_type == "Van";
                    }

                });

            return filteredTransportationServiceList;

        },
        convertStringToJson(value) {
            return JSON.parse(value.replace("\\", ""));
        },
        getItineraryElements_activities() {
            let activitieList = this.placeAttractionList.forEach(function(attaction, index) {
                // statements
            });
        },
        addItinerary() {
            this.itineraryCount = this.itineraryList.length+1;
            let itineraryId = this.itineraryCount;
            let itinerary = {};
            itinerary.id = itineraryId;
            itinerary.day = "Day " + itineraryId;
            itinerary.startDate = this.itineraryStartDate;
            itinerary.title = this.itineraryTitle;
            itinerary.guestCount = this.getGuestCount();
            itinerary.tour = "";
            itinerary.endDate = "October 11, 2023";
            itinerary.transportationBudget = 0;
            itinerary.transportationList = [];
            itinerary.pickUpLocationList = [];
            itinerary.dropOffLocationList = [];
            itinerary.ferryItemList = [];
            itinerary.noteItemList = [];
            itinerary.driverFeeList = [
                { 
                    driverFee : DRIVER_ALLOWANCE, 
                    label : "Hotel",
                    isEdit : false
                }
            ],
            itinerary.guideFeeList = [
                { 
                    guideFee : GUIDE_FEE_RATE, 
                    label : "Hotel",
                    isEdit : false
                }
            ],
            itinerary.hotelClass = "";
            itinerary.hotelBudget = 0;
            itinerary.hotelRate = 0;
            itinerary.hotelList = [];
            itinerary.locations = [];
            itinerary.activityBudget = 0;
            itinerary.activityList = [];
            itinerary.otherBudget = 0;
            itinerary.otherList = [];
            itinerary.isEdit = false;

            this.itineraryList.push(itinerary);
        },
        isTourTitleEditing(itinerary){

            return "title"+itinerary.id == this.isEditId  && this.isEdit;

           /* if(itinerary.id == this.editTourTitleId &&  itinerary.isEdit){
                return true;
            }else{
                return false;
            }*/

        },
        editTourTitle(event, itinerary, index){
            var button = event.target;
            var icon = button;


            if (!this.isEdit) {
                this.isEditId = "title"+itinerary.id;
                itinerary.isEdit = true;
                this.isEdit = true;
                icon.className = "ik ik-check f-16 text-success";
            } else {
                this.isEditId = null;
                this.isEdit = false;
                 itinerary.isEdit =false;
                icon.className = "ik ik-edit f-16 text-primary";
            }
            
        },
        saveGuestCount() {
            if (this.getGuestCount() > 0) {
                closeGuestCountDialog();
                openPlaceAttractionPickerDialog();
            }
        },
        checkGuestCount(event) {
            console.log(event.target.value);
            if(this.getGuestCount() >= MAX_GUEST_COUNT){
                event.preventDefault();
            }
        },
        onGuestCountChange(event) {
            console.log(event.target.value);
            let itemCount = parseInt(event.target.value);
            if(event.target.id == "adult"){
                this.maxAdultCount = MAX_GUEST_COUNT -  this.getGuestCount() +itemCount;
                this.maxChildCount = MAX_GUEST_COUNT -  this.getGuestCount();
                this.maxInfantCount = MAX_GUEST_COUNT -  this.getGuestCount();
            }
            if(event.target.id == "child"){
                this.maxChildCount = MAX_GUEST_COUNT -  this.getGuestCount() +itemCount;
                this.maxAdultCount = MAX_GUEST_COUNT -  this.getGuestCount();
                this.maxInfantCount =  MAX_GUEST_COUNT -  this.getGuestCount();
            }
            if(event.target.id == "infant"){
                this.maxInfantCount = MAX_GUEST_COUNT -  this.getGuestCount() +itemCount;
                this.maxAdultCount = MAX_GUEST_COUNT -  this.getGuestCount();
                this.maxChildCount = MAX_GUEST_COUNT -  this.getGuestCount();
            }
            this.itineraryList.forEach((itinerary) => {
                itinerary.guestCount = this.getGuestCount();
            });
            this.generatePackageRate();
        },
        addHotel(itinerary, elementType) {

            let selectedDay = itinerary.day;
            this.selectedItinerary = itinerary;
            this.selectedElementType = elementType;

            if (this.getGuestCount() == 0) {
                openGuestCountDialog();
                return
            }
            this.openHotelPickerDialog();

            this.itineraryHotelClassList = [];
            this.hotelClassList.forEach((hotelClass) => {
                //console.log(hotelClass);

                let hotel = {};
                hotel.id = hotelClass.id;
                hotel.class = hotelClass.description;
                hotel.rate = parseFloat(hotelClass.rate_per_person);
                hotel.hotelListStr = hotelClass.hotelList;
                hotel.hotelList = [];
                hotel.isAllowed = true;
                hotel.isEdit = false;
                this.itineraryHotelClassList.push(hotel);
            });
        },
        confirmedHotel(){

          this.itineraryList.forEach((itinerary) => {
               //console.log(this.selectedItinerary.day);
            if (itinerary.day == this.selectedItinerary.day) {
               itinerary.hotelClass = this.selectedHotelClass;
               itinerary.hotelRate = this.itineraryHotelBudget;
               itinerary.hotelBudget = this.itineraryHotelBudget;

               try{
                  let hotelArr = this.selectedHotelClass.hotelListStr.split(",");
                  for (var i = 0; i <  hotelArr.length; i++) {
                     let hotelObj = {};
                     hotelObj.title = hotelArr[i];
                     hotelObj.rate = this.itineraryHotelBudget;
                     hotelObj.isEdit = false;
                     hotelObj.label = "Hotel";
                     itinerary.hotelList.push(hotelObj);
                  }
               }catch(e) {
                    console.log( this.selectedHotelClass);
               }
            }

          });
          closeHotelPickerDialog(); 
          this.resetSelection();
          this.generatePackageRate();
        },
        openHotelPickerDialog(){
            openHotelPickerDialog();            
        },
        increaseHotelBudget(){
            this.itineraryHotelBudget += 100;
        },
        decreaseHotelBudget(){
            if((this.itineraryHotelBudget - 100) >= this.selectedHotelBudget ){
               this.itineraryHotelBudget -= 100;
            }
        },
        onSelectHotelClass(event, hotelClass){

            let value = event.target.value;
            this.selectedHotelClass = hotelClass;
            this.selectedHotelBudget = parseFloat(hotelClass.rate);
            this.itineraryHotelBudget =  this.getGuestCount() * this.selectedHotelBudget;

            console.log(this.selectedHotelClass + " | " + this.selectedHotelBudget + " | "+ this.itineraryHotelBudget);

        },
        removeHotel(item, index){
            this.itineraryList.forEach((itinerary) => {
                if (itinerary.day == item.day) {
                    itinerary.hotelList.splice(index, 1);

                    if(itinerary.hotelList.length == 0){
                        itinerary.hotelBudget = 0;
                    }
                }
            });
            this.generatePackageRate();
        },
        addActivity(itinerary, elementType) {

            let selectedDay = itinerary.day;
            this.selectedItinerary = itinerary;
            this.selectedElementType = elementType;

            if (this.getGuestCount() == 0) {
                openGuestCountDialog();
                return
            }
            openPlaceAttractionPickerDialog();
            this.selectedActivity = [];
        },
        confirmAddActivity() {

            this.itineraryList.forEach((itinerary) => {
                if (itinerary.day == this.selectedItinerary.day) {
                    let itineraryLocations = [];


                    this.selectedTransportation.forEach((transportation) => {
                        let item = transportation;
                        item.label = "transportation";
                        itinerary.transportationList.push(item);
                    });


                    this.selectedPickUpLocations.forEach((location) => {
                        let item = location;
                        item.label = "PickUp";
                        itinerary.pickUpLocationList.push(item);
                    });

                    
                     this.itineraryElementList.forEach((activity) => {
                        let item = activity;
                        item.id = Math.floor(Math.random() * 1000000000);

                        if (item.isCheck && item.label == "activity") {
                            if (!itineraryLocations.includes(item.location)) {
                                itineraryLocations.push(item.location);
                            }

                            itinerary.activityList.push(item);
                        }
                    });


                    this.selectedDropOffLocations.forEach((location) => {
                         const item = location;
                         item.label = "DropOff";
                        itinerary.dropOffLocationList.push(item);
                    });

                    if (itineraryLocations.length > 0) {
                        itinerary.tour = "";
                        itineraryLocations.forEach((location) => {
                            if (itinerary.tour == "") {
                                itinerary.tour = location;
                            } else {
                                itinerary.tour = itinerary.tour + " + " + location;
                            }
                        });

                        itinerary.tour = itinerary.tour + " Tour";
                    }
                    itinerary.locations = itineraryLocations;

                }
            });
            closePlaceAttractionPickerDialog();
            this.resetSelection();
            this.generatePackageRate();
        },
        resetSelection() {
            this.selectedTransportation = [];
            this.selectedItinerary = [];
            this.selectedPickUpLocations = [];
            this.selectedHotelClass = null;
            this.itineraryHotelBudget = 0;
            this.selectedDropOffLocations = [];
            this.itineraryElementList.forEach((item) => {
                item.isCheck = false;
            });

            let temp = JSON.stringify(this.itineraryList);
            this.itineraryList = this.convertStringToJson(temp);
        },
        removeItinerary(index) {
            this.itineraryList.splice(index, 1);
            if (this.itineraryList <= 0) {
                this.itineraryCount = 0;
            } else {
                this.itineraryCount = 1;
                this.itineraryList.forEach((itinerary) => {
                    let itineraryId = this.itineraryCount++;
                    itinerary.id = itineraryId;
                    itinerary.day = "Day " + itineraryId;
                });
            }
            this.generatePackageRate();
        },
        removePickup(item, index) {
            this.itineraryList.forEach((itinerary) => {
                if (itinerary.day == item.day) {
                    itinerary.pickUpLocationList.splice(index, 1);
                }
            });
            this.generatePackageRate();
        },
        removeDropoff(item, index) {
            this.itineraryList.forEach((itinerary) => {
                if (itinerary.day == item.day) {
                    itinerary.dropOffLocationList.splice(index, 1);
                }
            });
            this.generatePackageRate();
        },
        removeActivity(item, index) {
            this.itineraryList.forEach((itinerary) => {
                if (itinerary.day == item.day) {
                    itinerary.activityList.splice(index, 1);

                }
            });
            this.generatePackageRate();
        },
        removeTransportation(item, index) {
            this.itineraryList.forEach((itinerary) => {
                if (itinerary.day == item.day) {
                    itinerary.transportationList.splice(index, 1);

                    if(itinerary.transportationList.length == 0){
                        itinerary.transportationBudget = 0;
                    }

                }
            });
            this.generatePackageRate();
        },
        addOtherItem(itinerary){


        },
        isEditingOthers(others){

        },
        editOthers(event,hotel, index){

        },
        removeOthers(itinerary, index){

        },
        getOthersBudget(itinerary){
            return itinerary.otherBudget;
        },
        getActivityList() {
            this.transportationServiceList.forEach((transportation) => {

                this.itineraryElementList.push(transportation);
            });
            this.placeAttractionList.forEach((attraction) => {

                this.itineraryElementList.push(attraction);
            });

            return this.itineraryElementList;
        },
        getAllLocationPoints() {
            let locationPointArr = this.placeLocationList.filter(location => {
                return location.label == "location_point";
            });
            return locationPointArr;
        },
        setActivityList() {

            this.locations = [];
            this.itineraryElementList = [];
            
            this.placeAttractionList.forEach((header) => {
                
                if (!this.locations.includes(header.location)) {
                    this.locations.push(header.location);

                    const subtitle = {};
                    subtitle.title = header.location;
                    subtitle.description = header.location;
                    subtitle.label = "header";
                    subtitle.isCheck = false;

                    var temp =  Object.assign({}, subtitle);
                    this.itineraryElementList.push(temp);
                    this.placeAttractionList.forEach((attraction) => {

                        if (header.location == attraction.location) {

                            const activity = {};
                            activity.id = 1;
                            activity.title = attraction.title;
                            activity.description = attraction.description;
                            activity.entranceFee_local = attraction.entranceFee_local;
                            activity.entranceFee_foreign = attraction.entranceFee_foreign;
                            activity.parkingFee = attraction.parkingFee;
                            activity.environmentalFee = attraction.environmentalFee;
                            activity.location = attraction.location;
                            activity.isCheck = attraction.isCheck;
                            activity.code = attraction.code;
                            activity.label = "activity";
                            activity.isCheck = false;

                            var temp =  Object.assign({}, activity);

                            this.itineraryElementList.push(temp);
                        }
                    });
                }
            });

            this.itineraryActivityList = Object.assign({}, this.itineraryElementList);
        },
        getModifiedActivityList(){
            var temp = this.itineraryElementList;
            return temp;
        },
        getActivityElement(activity) {
            if (activity.label == "transportation") {
                return "transportation-element";
            } else if (activity.label == "PickUp" || activity.label == "DropOff") {
                return "location-point-element";
            } else if (activity.label == "Hotel") {
               return "hotel-element";
            } else {
                return "activity-element";
            }
        },
        formatDate(event) {
            console.log(event.target.value);
        },
        convertStringToJson(value) {
            return JSON.parse(value.replace("\\", ""));
        },
        initDatePicker() {
            initDatePicker();
        },
        onSelectLocationGroup(event) {
            let location = event.target.value;
            let checked = event.target.checked;

            this.itineraryElementList.forEach((activity) => {

                if (location == activity.location && activity.label == "activity") {
                    if (checked) {
                        activity.isCheck = true;
                    } else {
                        activity.isCheck = false;
                    }
                }
            });
        },
        autoTransportationRateDetection(tour, guestCount) {

            console

            return this.transportationServiceList.filter(transpo => {

                if (guestCount <= 3 && transpo.title == tour) {
                      console.log("car");
                    return transpo.vehicle_type == "Car";
                } else
                if (guestCount > 3 && guestCount < 6 && transpo.title == tour) {
                      console.log("SUV");
                    return transpo.vehicle_type == "SUV";
                } else
                if (guestCount >= 6 && guestCount <= 12 && transpo.title == tour) {
                    console.log("Van");
                    return transpo.vehicle_type == "Van";
                }

            });

        },
        generatePackageRate() {

            var guideFeeRate = GUIDE_FEE_RATE;
            var driverFeeRate = DRIVER_ALLOWANCE;
            var agencyFee = AGENCY_FEE;
            var hotelRate = HOTEL_RATE;

            this.itineraryBreakdown = {};
            this.itineraryBreakdown.breakdownList = [];
            this.itineraryBreakdown.specialTourList = [];
            this.itineraryBreakdown.specialTour = 0;
            this.itineraryBreakdown.transportation = 0;
            this.itineraryBreakdown.entranceFee = 0;
            this.itineraryBreakdown.total = 0;
            this.itineraryBreakdown.hotel = 0;
            this.itineraryBreakdown.parking = 0;
            this.itineraryBreakdown.guideFee = 0;
            this.itineraryBreakdown.driverFee = 0;
            this.itineraryBreakdown.packageNetRate = 0;
            this.itineraryBreakdown.agencyFee = 0;
            this.itineraryBreakdown.packagePerPersonRate  = 0;

            this.itineraryList.forEach((itinerary, index) => {

                let breakdown = {};
                breakdown.day = "Day "+ index+1;
                breakdown.hotel = 0;
                breakdown.hotelList = [];
                breakdown.transportationList = [];
                breakdown.transportation = 0;
                breakdown.entranceFeeList = [];
                breakdown.entranceFee = 0;
                breakdown.tollfeeList = [];
                breakdown.tollFee = 0;
                breakdown.parkingList = [];
                breakdown.parking = 0;
                breakdown.guideFee = 0;
                breakdown.driverFee = 0;
                breakdown.agencyFee = 0;
                breakdown.others = 0;

                itinerary.transportationList.forEach((transportation) => {

                    if(this.getGuestCount() <= 12 ){
                        let transportationWiseRate = this.autoTransportationRateDetection(transportation.title, this.getGuestCount());

                        let item = {}
                        item.title = transportationWiseRate[0].title;
                        item.rate = transportationWiseRate[0].rate;
                        item.rate_per_hour = transportationWiseRate[0].rate_per_hour;
                        item.vehicle_type = transportationWiseRate[0].vehicle_type;
                        breakdown.transportationList.push(item);
                        breakdown.transportation = breakdown.transportation + parseFloat(transportationWiseRate[0].rate);
                        
                        itinerary.transportationBudget = breakdown.transportation;
                    }else{
                        let item = {}
                        item.title = transportation.title;
                        item.rate = transportation.rate;
                        item.rate_per_hour = transportation.rate_per_hour;
                        item.vehicle_type = transportation.vehicle_type;
                        breakdown.transportationList.push(item);
                        breakdown.transportation = breakdown.transportation + parseFloat(transportation.rate);
                        
                        itinerary.transportationBudget = breakdown.transportation;
                    }

                });

                itinerary.activityList.forEach((activity) => {

                    let item = {}
                    item.title = activity.title;
                    item.rate = activity.entranceFee_local;
                    item.parking = activity.parkingFee;
                    item.others = activity.environmentalFee;
                    item.code = activity.code;
                    breakdown.entranceFeeList.push(item);

                    if(activity.title == "10,000 Roses Cafe and Restaurant"){
                       breakdown.tollFee += 180;
                       breakdown.transportation += 700;
                    }
 
                    breakdown.entranceFee += (parseFloat(activity.entranceFee_local) + parseFloat(activity.environmentalFee)) * this.getGuestCount();
                    breakdown.parking += parseFloat(activity.parkingFee);
                    
                    itinerary.activityBudget = breakdown.entranceFee;

                    this.checkSpecialTour(activity);

                });

                itinerary.guideFeeList.forEach((guide) => {
                    breakdown.guideFee = breakdown.guideFee +  parseFloat(guide.guideFee);
                });

                itinerary.driverFeeList.forEach((driver) => {
                    breakdown.driverFee = breakdown.driverFee +  parseFloat(driver.driverFee);
                });
                

                breakdown.hotel += parseFloat(itinerary.hotelBudget);
                breakdown.agencyFee = breakdown.agencyFee + agencyFee;
                breakdown.total =  breakdown.hotel + breakdown.transportation + breakdown.entranceFee + breakdown.tollFee + breakdown.parking + breakdown.guideFee + breakdown.driverFee + breakdown.agencyFee + breakdown.others ;
                breakdown.tour = itinerary.tour;
                breakdown.day = itinerary.day;

                this.itineraryBreakdown.breakdownList.push(breakdown);

            });

            this.activeSpecialTour.forEach((item) => {
                let specialTourItem = this.getSpecialTourData(item);
                if(specialTourItem){
                    this.itineraryBreakdown.specialTour += parseFloat(specialTourItem.rate);
                    this.itineraryBreakdown.specialTourList.push(specialTourItem);
                }       
            });

            this.itineraryBreakdown.breakdownList.forEach((item) => {
                this.itineraryBreakdown.total += parseFloat(item.total) ;
                this.itineraryBreakdown.hotel += parseFloat(item.hotel);
                this.itineraryBreakdown.transportation += parseFloat(item.transportation);
                this.itineraryBreakdown.entranceFee += parseFloat(item.entranceFee);
                this.itineraryBreakdown.parking += parseFloat(item.parking);
                this.itineraryBreakdown.guideFee += parseFloat(item.guideFee);
                this.itineraryBreakdown.driverFee += parseFloat(item.driverFee);
                this.itineraryBreakdown.agencyFee+= parseFloat(item.agencyFee);
            });

            this.itineraryBreakdown.packageNetRate = this.itineraryBreakdown.total;
            this.itineraryBreakdown.packagePerPersonRate =  Math.round(this.itineraryBreakdown.packageNetRate / this.getGuestCount());
        
            this.packageNetRate = this.itineraryBreakdown.packageNetRate;
            this.packagePerPersonRate = this.itineraryBreakdown.packagePerPersonRate;
          
            console.log(this.itineraryBreakdown);

        },
        generateAdvancePackageRate() {

            var guideFeeRate = GUIDE_FEE_RATE;
            var driverFeeRate = DRIVER_ALLOWANCE;
            var agencyFee = AGENCY_FEE;
            var hotelRate = HOTEL_RATE;

            this.itineraryAdvanceRateList = [];

            if(this.itineraryGuestCountMin == 0 || this.itineraryGuestCountMax == 0){
                alert("Invalid Guest count range.")
            }

            if(this.itineraryGuestCountMin == this.itineraryGuestCountMax){
                alert("Invalid Guest count range.")
            }

            for(let guestCount = this.itineraryGuestCountMin; guestCount <= this.itineraryGuestCountMax; guestCount++){

              let itineraryAdvance = {};
              itineraryAdvance.breakdownList = [];
              itineraryAdvance.transportation = 0;
              itineraryAdvance.entranceFee = 0;
              itineraryAdvance.total = 0;
              itineraryAdvance.hotel = 0;
              itineraryAdvance.parking = 0;
              itineraryAdvance.guideFee = 0;
              itineraryAdvance.driverFee = 0;
              itineraryAdvance.packageNetRate = 0;
              itineraryAdvance.agencyFee = 0;
              itineraryAdvance.packagePerPersonRate  = 0;

              this.itineraryList.forEach((itinerary, index) => {

                  let breakdown = {};
                  breakdown.day = "Day "+ index+1;
                  breakdown.hotel = 0;
                  breakdown.hotelList = [];
                  breakdown.transportationList = [];
                  breakdown.transportation = 0;
                  breakdown.entranceFeeList = [];
                  breakdown.entranceFee = 0;
                  breakdown.tollfeeList = [];
                  breakdown.tollFee = 0;
                  breakdown.parkingList = [];
                  breakdown.parking = 0;
                  breakdown.guideFee = 0;
                  breakdown.driverFee = 0;
                  breakdown.agencyFee = 0;
                  breakdown.others = 0;

                  itinerary.transportationList.forEach((transportation) => {
                    if(guestCount <= 12 ){
                        let transportationWiseRate = this.autoTransportationRateDetection(transportation.title, guestCount);

                        let item = {}
                        item.title = transportationWiseRate[0].title;
                        item.rate = transportationWiseRate[0].rate;
                        item.rate_per_hour = transportationWiseRate[0].rate_per_hour;
                        item.vehicle_type = transportationWiseRate[0].vehicle_type;
                        breakdown.transportationList.push(item);
                        breakdown.transportation = breakdown.transportation + parseFloat(transportationWiseRate[0].rate);
                        
                        itinerary.transportationBudget = breakdown.transportation;
                    }else{
                        let item = {}
                        item.title = transportation.title;
                        item.rate = transportation.rate;
                        item.rate_per_hour = transportation.rate_per_hour;
                        item.vehicle_type = transportation.vehicle_type;
                        breakdown.transportationList.push(item);
                        breakdown.transportation = breakdown.transportation + parseFloat(transportation.rate);
                        
                        itinerary.transportationBudget = breakdown.transportation;
                    }
                  });

                  itinerary.activityList.forEach((activity) => {

                      let item = {}
                      item.title = activity.title;
                      item.rate = activity.entranceFee_local;
                      item.parking = activity.parkingFee;
                      item.others = activity.environmentalFee;
                      breakdown.entranceFeeList.push(item);

                      if(activity.title == "10,000 Roses Cafe and Restaurant"){
                         breakdown.tollFee += 180;
                         breakdown.transportation += 700;
                      }
   
                      breakdown.entranceFee += (parseFloat(activity.entranceFee_local) + parseFloat(activity.environmentalFee)) * parseInt(guestCount);
                      breakdown.parking += parseFloat(activity.parkingFee);
                      //console.log(entranceFees);
                  });

                  itinerary.guideFeeList.forEach((guide) => {
                        breakdown.guideFee = breakdown.guideFee +  parseFloat(guide.guideFee);
                  });

                  itinerary.driverFeeList.forEach((driver) => {
                        breakdown.driverFee = breakdown.driverFee +  parseFloat(driver.driverFee);
                  });

                  breakdown.hotel += parseFloat(itinerary.hotelBudget);
                  breakdown.agencyFee = breakdown.agencyFee + agencyFee;
                  breakdown.total =  breakdown.hotel + breakdown.transportation + breakdown.entranceFee + breakdown.tollFee + breakdown.parking + breakdown.guideFee + breakdown.driverFee + breakdown.agencyFee + breakdown.others ;

            

                  itineraryAdvance.breakdownList.push(breakdown);

              });


              this.activeSpecialTour.forEach((item) => {
                let specialTourItem = this.getSpecialTourData(item);
                if(specialTourItem){
                    itineraryAdvance.specialTour += parseFloat(specialTourItem.rate);
                    itineraryAdvance.specialTourList.push(specialTourItem);
                }       
              });

              itineraryAdvance.breakdownList.forEach((item) => {
                 
                  itineraryAdvance.total += parseFloat(item.total) ;
                  itineraryAdvance.hotel += parseFloat(item.hotel);
                  itineraryAdvance.transportation += parseFloat(item.transportation);
                  itineraryAdvance.entranceFee += parseFloat(item.entranceFee);
                  itineraryAdvance.parking += parseFloat(item.parking);
                  itineraryAdvance.guideFee += parseFloat(item.guideFee);
                  itineraryAdvance.driverFee += parseFloat(item.driverFee);
                  itineraryAdvance.agencyFee+= parseFloat(item.agencyFee);

              });

              itineraryAdvance.packageNetRate = itineraryAdvance.total;
              itineraryAdvance.packagePerPersonRate =  Math.round(itineraryAdvance.packageNetRate / guestCount);


              let advanceRate = {};
              advanceRate.guestCount = guestCount + " guests";
              advanceRate.packageNetRate = itineraryAdvance.packageNetRate.toLocaleString("en-US");
              advanceRate.packagePerPersonRate = itineraryAdvance.packagePerPersonRate.toLocaleString("en-US");
              advanceRate.breakdown = itineraryAdvance.breakdownList;
              
              this.itineraryAdvanceRateList.push(advanceRate);
              console.log(advanceRate);
            }

            closeAdvanceGenrateRatesDialog();

        },
        saveQuotation() {

            if (this.itineraryTitle == "") {
                return alert("Please enter title.");
            }

            if (this.getGuestCount() == 0) {
                return alert("Please enter guest count.");
            }

            let save = {};
            save.title = this.itineraryTitle;
            save.endDate = getTourEndDate();
            save.startDate = getTourStartDate();
            save.guestCount = this.getGuestCount();
            save.adult = this.itineraryGuestCount.adult;
            save.child = this.itineraryGuestCount.child;
            save.infant = this.itineraryGuestCount.infant;
            save.pickUpLocationList = this.pickUpLocationList;
            save.dropOffLocationList = this.dropOffLocationList;
            save.noteItemList = this.noteItemList;
            save.itineraryList = this.itineraryList;
            save.itineraryAdvanceRateList =  this.itineraryAdvanceRateList;
            save.packageNetRate = this.packageNetRate;
            save.packagePerPersonRate = this.packagePerPersonRate;


            let data = JSON.stringify(save);
            console.log("saving quotation . . . .");
            console.log(save);
            axios('https://tours.wanderlustphtravel.com/admin/rest/api_save_quotation.php', {
                method: 'POST',
                mode: 'no-cors',
                data: data
            }).then((response) => {

                console.log(response);
                showToastPosition('top-right');
            }).catch((e) => {
                console.log(e);
            });
        },
        async updateQuotation() {

            if (this.itineraryTitle == "") {
                return alert("Please enter title.");
            }

            if (this.itineraryGuestCount == 0) {
                return alert("Please enter guest count.");
            }

            let update = {};
            update.id = this.id;
            update.title = this.itineraryTitle;
            update.endDate = getTourStartDate();
            update.startDate = getTourEndDate();
            update.guestCount = this.getGuestCount();
            update.adult = this.itineraryGuestCount.adult;
            update.child = this.itineraryGuestCount.child;
            update.infant = this.itineraryGuestCount.infant;
            update.itineraryList = this.itineraryList;
            update.itineraryAdvanceRateList =  this.itineraryAdvanceRateList;
            update.packageNetRate = this.packageNetRate;
            update.packagePerPersonRate = this.packagePerPersonRate;

            let data = JSON.stringify(update);
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_update_quotation.php', {
                method: 'POST',
                mode: 'no-cors',
                data: data
            }).then((response) => {
                console.log("Quotation updated.");
                showToastPosition('top-right');
            }).catch((e) => {
                console.log(e);
            });
        },
        async copyQuotation() {


            if (this.itineraryTitle == "") {
                return alert("Please enter title.");
            }

            if (this.itineraryGuestCount == 0) {
                return alert("Please enter guest count.");
            }

            let save = {};
            save.id = this.id;
            save.title = this.duplicateTitle
            save.startDate = getTourStartDate();
            save.endDate = getTourEndDate();
            save.guestCount = this.getGuestCount();
            save.adult = this.itineraryGuestCount.adult;
            save.child = this.itineraryGuestCount.child;
            save.infant = this.itineraryGuestCount.infant;
            save.itineraryList = this.itineraryList;
            save.packageNetRate = this.packageNetRate;
            save.packagePerPersonRate = this.packagePerPersonRate;
            console.log(save);

            let data = JSON.stringify(save);
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_save_quotation.php', {
                method: 'POST',
                mode: 'no-cors',
                data: data
            }).then((response) => {
                console.log("Quotation successfully duplcated.");
                closeDuplicateQuotatationDialog();
                showToastPosition('top-right');
                let duplcatedId = response.data.data[0].id;
                setTimeout(() => this.redirect(duplcatedId), 3000);

            }).catch((e) => {
                console.log(e);
            });
        },
        proceedBook() {

            console.log("proceed booking..");

            this.validateBookingDetails();
            this.generateTourInclusion();

            let startDate = getTourEndDate();
            let endDate = getTourEndDate();

            if (!isTodayOrFuture(startDate)) {
                alert("Invalid tour start date.");
            }

            if (!moment(endDate).isSameOrAfter(startDate)) {
                alert("Invalid tour end date.");
            }

            let book = {};
            book.title = this.itineraryTitle;
            book.description = this.itineraryTitle;
            book.label = this.itineraryTitle;

            book.tourCategoryId = 0;
            book.tourTypeId = 0;

            //event
            book.endDate = getTourEndDate();
            book.startDate = getTourStartDate();
            book.backgroundColor = getBackgroundColor();

            book.itineraryList = this.itineraryList;
            book.itineraryInclusion = this.itineraryInclusion;
            book.itineraryBreakdown = this.itineraryBreakdown;
            book.packageRate = this.packageNetRate;
            book.packagePerPersonRate = this.packagePerPersonRate;
            book.guestCount = this.getGuestCount();
            book.adult = this.itineraryGuestCount.adult;
            book.child = this.itineraryGuestCount.child;
            book.infant = this.itineraryGuestCount.infant;
            book.itineraryAdvanceRateList =  this.itineraryAdvanceRateList;
            book.termsOfPaymentList = TERMS_OF_PAYMENT_LIST;
            book.itineraryCount = this.itineraryList.length;
            book.guestName = "";
            book.guestEmail = "";
            book.guestPhone = "";

            book.status = "Active";


            console.log(book);

            let data = JSON.stringify(book);
            axios('https://tours.wanderlustphtravel.com/admin/rest/api_save_booking.php', {
                method: 'POST',
                mode: 'no-cors',
                data: data
            }).then((response) => {

                console.log(response);
                showToastPosition('top-right');


            }).catch((e) => {
                console.log(e);
            });
        },
        validateBookingDetails() {
            if (this.itineraryTitle == "") {
                return alert("Please enter title.");
            }

            if (this.itineraryGuestCount == 0) {
                return alert("Please enter guest count.");
            }

            if (getTourStartDate() == '0000-00-00 00:00:00' ||
                getTourStartDate() == null) {
                return alert("Please enter start date.");
            }

            if (getTourEndDate() == '0000-00-00 00:00:00' ||
                getTourEndDate() == null) {
                return alert("Please enter end date.");
            }

            var mStart = moment(getTourStartDate());
            var mEnd = moment(getTourEndDate());
            return mStart.isBefore(mEnd);

            if (mStart.isBefore(mEnd)) {
                return alert("Please enter valid end date.");
            }

        },
        openDuplicateQuotatationDialog() {
            openDuplicateQuotatationDialog();

            this.duplicateTitle = "";
            this.duplicateStartDate = this.itineraryStartDate;
            this.duplicateEndDate = this.itineraryEndDate;
            this.duplicateGuestCount = this.itineraryGuestCount;
        },
        closeDuplicateQuotatationDialog() {
            closeDuplicateQuotatationDialog();
        },
        isEditingGuideFee(guideFee) {
            return guideFee.isEdit && this.isEdit;
        },
        editGuideFee(event, guideFee, index) {
            var button = event.target;
            var icon = button;


            if (!this.isEdit) {
                this.isEditId = index;
                guideFee.isEdit = true;
                this.isEdit = true;
                icon.className = "ik ik-check f-16 text-success";
            } else {
                this.isEditId = null;
                this.isEdit = false;
                guideFee.isEdit =false;
                icon.className = "ik ik-edit f-16 text-primary";
            }
        },
        isEditingDriverFee(driver) {
            return driver.isEdit && this.isEdit;
        },
        editDriverFee(event, driver, index) {
            var button = event.target;
            var icon = button;


            if (!this.isEdit) {
                this.isEditId = index;
                driver.isEdit = true;
                this.isEdit = true;
                icon.className = "ik ik-check f-16 text-success";
            } else {
                this.isEditId = null;
                this.isEdit = false;
                driver.isEdit =false;
                icon.className = "ik ik-edit f-16 text-primary";
            }
        },
        isEditingHotel(hotel) {
            return hotel.isEdit && this.isEdit;
        },
        editHotel(event, hotel, index) {
            var button = event.target;
            var icon = button;


            if (!this.isEdit) {
                this.isEditId = hotel.id;
                hotel.isEdit = true;
                this.isEdit = true;
                icon.className = "ik ik-check f-16 text-success";
            } else {
                this.isEditId = null;
                this.isEdit = false;
                  hotel.isEdit =false;
                icon.className = "ik ik-edit f-16 text-primary";
            }
        },
        isEditing(activity) {
            return activity.id == this.isEditId && this.isEdit;
        },
        editActivity(event, activity, index) {
            var button = event.target;
            var icon = button;


            if (!this.isEdit) {
                this.isEditId = activity.id;
                this.isEdit = true;
                icon.className = "ik ik-check f-16 text-success";
            } else {
                this.isEditId = null;
                this.isEdit = false;
                icon.className = "ik ik-edit f-16 text-primary";
            }
        },
        openAdvanceGenrateRatesDialog(){
           openAdvanceGenrateRatesDialog();
        },
        closeAdvanceGenrateRatesDialog(){
           closeAdvanceGenrateRatesDialog();
        },
        openViewItineraryDialog() {
            openViewItineraryDialog();
            this.generateTourInclusion();
            this.generatePackageRate();
        },
        closeViewItineraryDialog() {
            closeViewItineraryDialog()
            this.itineraryInclusion = [];
        },
        generateTourTitle() {
            let tourLength = this.itineraryList.length;
            let tourTitle = "";
            if (tourLength > 1) {
                tourTitle = tourLength + "D" + (tourLength - 1) + "N" + "Cebu Tour";
            } else {
                tourTitle = tourLength + "D" + " Cebu Tour";
            }
            return tourTitle;
        },
        getTourDate() {
            return getTourStartDate() + " - " + getTourEndDate();
        },
        getNumberOfGuests() {
            return this.getGuestCount() > 1 ? this.getGuestCount() + " guests" : this.getGuestCount() + " guest";
        },
        generateTourInclusion() {

            this.itineraryInclusion = [];
            this.tourInclusionList.forEach((inclusion) => {

                if (!!Number(inclusion.isGeneral)) {
                    this.itineraryInclusion.push(inclusion);
                }

                this.itineraryList.forEach((itinerary) => {
                    itinerary.activityList.forEach((activity) => {
                        if (inclusion.attractionId == activity.id) {

                            this.itineraryInclusion.push(inclusion);
                        }
                    });

                });
            });

            console.log("Tour inclusion generated")
            console.log(this.itineraryInclusion);

        },
        getDatePickersInitialized() {
            initializeDatePickers();
        },
        getTransportationBudget(itinerary){
            return itinerary.transportationBudget;
        },
        getActivityBudget(itinerary){
            return itinerary.activityBudget;
        },
        getHotelBudget(itinerary){
            return itinerary.hotelBudget;
        },
        diplayTourTitle(itinerary){
            if(itinerary.tour == ""){
                return itinerary.tour;
            }else{
                let defaultTourTitle = "";
                if (itinerary.activityList.length > 0) {
                    let tempLocation = [];
                    
                    itinerary.activityList.forEach((activity) => {
                        console.log(activity.location);
                        if (!tempLocation.includes(activity.location)) {
                           tempLocation.push(activity.location);
                           if(defaultTourTitle == ""){
                                 defaultTourTitle = activity.location;
                           }else{
                                 defaultTourTitle = defaultTourTitle + " + "+ activity.location
                           }
                        }
                    });

                    defaultTourTitle = defaultTourTitle + " Tour";
                }
                return defaultTourTitle;
            }
        },
        diplayHotel(itinerary, hotel, index){
            if(index != (itinerary.hotelList.length-1)){
                return hotel.title + ", ";
            }else{
                 return hotel.title;
            }
        },
        displayPackageRate(){
            return this.packageNetRate.toLocaleString("en-US");
        },
        displayPerPersonRate(){
            return this.packagePerPersonRate.toLocaleString("en-US");
        },
        copyItineraryToClipboard(){
            copyItineraryToClipboard();
        },
        onItineraryReady(event) {
            console.log(event.sortable);
        },
        onItineraryOrderChange(event, activityList) {
          let itemIndex = event.item.id;
          let item = activityList[itemIndex];
          
          activityList.splice(event.oldIndex, 1);
          activityList.splice(event.newIndex, 0, item);
          
        },
        checkSpecialTour(activity){
            console.log(activity.location);
            if(activity.location == "Bantayan"){
                if(!this.activeSpecialTour.includes("Bantayan Tour")){
                    this.activeSpecialTour.push("Bantayan Tour");
                    this.activeSpecialTourList = this.getSpecialTourData("Bantayan Tour");
                }
            }
        },
        getSpecialTourData(item){
            console.log(this.getGuestCount());
            if(this.getGuestCount() <= 12){
                var specialTour = null;
                let specialTourRate = null;
                 console.log(this.specialTourList);
                specialTour = this.specialTourList.filter(tour => {
                    return tour.title == item;
                });

                console.log(specialTour[0]);

                let data =  {};
                if(specialTour.length > 0){
                    specialTourRate = specialTour[0].rates.filter(tour => {
                       return tour.guest_count == this.getGuestCount();
                    });
                    data.title = specialTour[0].title;
                    data.guest_count = this.getGuestCount();
                    data.rate = specialTourRate[0].rate_per_pax
                }
                return data;
               
            }

        }
    },
    data() {
        return {
            tourId: null,
            page: "Create Itinerary",
            pageTitle: "Create Itinerary",
            itineraryTitle: "",
            itineraryStartDate: "",
            itineraryEndDate: "",
            itineraryGuestCount: {
                adult: 0,
                child: 0,
                infant: 0
            },
            itineraryGuestCountMin: 0,
            itineraryGuestCountMax: 0,
            itineraryAdvanceRateList: [],
            itineraryInclusion: [],
            itineraryItems: [],
            itineraryBreakdown: [],
            itineraryActivityList: [],
            duplicateTitle: "",
            duplicateStartDate: null,
            duplicateEndDate: null,
            duplicateGuestCount: 0,
            packageNetRate: 0,
            packagePerPersonRate: 0,
            itineraryElementList: [],
            tourInclusionList: [],
            selectedLocation: [],
            selectedDropOffLocations: [],
            selectedPickUpLocations: [],
            selectedElementType: null,
            placeLocationList: [],
            locationPointList: [],
            placeAttractionList: [],
            selectedTransportation: [],
            selectedItinerary: null,
            selectedLocationPoints: [],
            selectedActivity: [],
            selectedHotel: [],
            selectedHotelClass: null,
            selectedHotelBudget: null,
            hotelClassList: [],
            itineraryHotelBudget: 0,
            itineraryHotelClassList: [],
            itineraryCount: 0,
            itineraryList: [],
            transportationServiceLis: [],
            transportationServiceList: [
                { title: "Pickup from the hotel accommodation" },
                { title: "Pickup from the airport" },
                { title: "Drop off to the hotel accommodation" },
                { title: "Drop off from the airport" },
                { title: "Ferry Trip" },
            ],
            tour: {
                title: "",
                startDate: "",
                endDate: "",
                guestCount: 0
            },
            isEdit: false,
            isEditId: null,
            maxAdultCount : MAX_GUEST_COUNT,
            maxChildCount : MAX_GUEST_COUNT,
            maxInfantCount : MAX_GUEST_COUNT,
            editTourTitleId: null,
            activeSpecialTour: [],
            activeSpecialTourList: [],
            specialTourList: []
           
        }
    },
    components: {

    }
});

function isTodayOrFuture(date) {
    date = stripTime(date);
    return date.diff(stripTime(moment.now())) >= 0;
}

function stripTime(date) {
    date = moment(date);
    date.hours(0);
    date.minutes(0);
    date.seconds(0);
    date.milliseconds(0);
    return date;
}

function getBackgroundColor() {
    let index = Math.floor(Math.random() * BG_COLOR.length);
    return BG_COLOR[index];
}


function copyItineraryToClipboard(){
    let html = document.getElementById("itinerary-summary");
    const clipboardItem = new ClipboardItem({
        "text/plain": new Blob(
            [html.innerText],
            { type: "text/plain" }
        ),
        "text/html": new Blob(
            [html.outerHTML],
            { type: "text/html" }
        ),
    });

    navigator.clipboard.write([clipboardItem]);
}

function setTourStartDate(value) {
    $("#tourStartDate").val(moment(value).format('MMMM D, YYYY'));
}

function setTourEndDate(value) {
    $("#tourEndDate").val(moment(value).format('MMMM D, YYYY'));
}

function getTourStartDate() {
    return $("#tourStartDate").val();
}

function getTourEndDate() {
    return $("#tourEndDate").val();
}

function openHotelPickerDialog(){
  $('#hotelPickerDialog').modal('show');
}

function closeHotelPickerDialog(){
  $('#hotelPickerDialog').modal('hide');
}


function openAdvanceGenrateRatesDialog(){
  $('#advanceGenrateRatesDialog').modal('show');
}

function closeAdvanceGenrateRatesDialog(){
  $('#advanceGenrateRatesDialog').modal('hide');
}

function openGuestCountDialog() {
    $('#guestCountDialog').modal('show');
}

function closeGuestCountDialog() {
    $('#guestCountDialog').modal('hide');
}

function openViewItineraryDialog() {
    $('#viewItineraryDialog').modal('show');
}

function closeViewItineraryDialog() {
    $('#viewItineraryDialog').modal('hide');
}

function closePlaceAttractionPickerDialog() {
    $('#placeAttractionPickerDialog').modal('hide');
}

function openPlaceAttractionPickerDialog() {
    $('#placeAttractionPickerDialog').modal('show');
}

function initializeDatePickers() {
    $(document).ready(function() {

        $('#tourStartDate').datetimepicker({
            format: 'MMMM D, YYYY'
        });

        $('#tourEndDate').datetimepicker({
            format: 'MMMM D, YYYY'
        });

        $('#tourStartDate').on("input", function(){ // or use "change" if you need
          // DO SOMETHING
            let value = $(this).val();

            if(getTourEndDate() == "" || getTourEndDate() == null){
                $('#tourEndDate').val(value);
            }else{
                if( moment(getTourEndDate()).isBefore(getTourStartDate())){
                    $('#tourEndDate').val(value);
                }
            }
            
        });

    });
}

function initPackageRate() {
    Timer = setInterval(doGeneratePackageRate, 1000);
}

function doGeneratePackageRate() {
    var App = app._instance;
    if (App.data.itineraryList === undefined || App.itineraryList == 0) {
           console.log("itineraryList is empty");
           return;
    }
    if (App.data.placeAttractionList == 0) {
           console.log("placeAttractionList is empty");
           return;
    }

    if (App.data.specialTourList == 0) {
           console.log("specialTourList is empty");
           return;
    }

    if (App.data.placeLocationList == 0) {
           console.log("placeLocationList is empty");
           return;
    }

    if (App.data.hotelClassList == 0) {
           console.log("hotelClassList is empty");
           return;
    }

    if (App.data.tourInclusionList == 0) {
           console.log("tourInclusionList is empty");
           return;
    }
    if (App.data.transportationServiceList == 0) {
           console.log("transportationServiceList is empty");
           return;
    }

    console.log("calculating package rate .....");
    clearTimeout(Timer); 
    App.ctx.generateTourInclusion();;
    App.ctx.generatePackageRate();
}