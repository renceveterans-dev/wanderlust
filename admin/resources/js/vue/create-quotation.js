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
        },

        async getAllPlaceAttractions() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_place_attraction.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                this.placeAttractionList = response.data.data;
                this.getModifiedActivityList();
            }).catch((e) => {
                console.log(e);
            });
        },
        async getAllPlaceLocation() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_place_location.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                //console.log(response.data.data);
                this.placeLocationList = response.data.data;
                this.locationPointList = this.getAllLocationPoints();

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
        getFilteredTransportationServiceList() {

            let filteredTransportationServiceList = this.transportationServiceList
                .filter(transpo => {

                    if (this.itineraryGuestCount <= 3) {
                        return transpo.vehicle_type == "Car";
                    } else
                    if (this.itineraryGuestCount >= 4 && this.itineraryGuestCount <= 5) {
                        return transpo.vehicle_type == "SUV";
                    } else
                    if (this.itineraryGuestCount >= 6 && this.itineraryGuestCount <= 12) {
                        return transpo.vehicle_type == "Van";
                    }

                });

            return filteredTransportationServiceList;

        },
        getItineraryElements_activities() {
            let activitieList = this.placeAttractionList.forEach(function(attaction, index) {
                // statements
            });
        },
        addItinerary() {
            let itineraryId = this.itineraryCount++;
            let itinerary = {};
            itinerary.id = itineraryId;
            itinerary.day = "Day " + itineraryId;
            itinerary.startDate = this.itineraryStartDate;
            itinerary.title = this.itineraryTitle;
            itinerary.guestCount = this.itineraryGuestCount;
            itinerary.tour = "";
            itinerary.endDate = "October 11, 2023";
            itinerary.transportationBudget = 0;
            itinerary.transportationList = [];
            itinerary.pickUpLocationList = [];
            itinerary.dropOffLocationList = [];
            itinerary.ferryItemList = [];
            itinerary.noteItemList = [];
            itinerary.hotelClass = "";
            itinerary.hotelBudget = 0;
            itinerary.hotelList = [];
            itinerary.locations = [];
            itinerary.activityBudget = 0;
            itinerary.activityList = [];

            this.itineraryList.push(itinerary);
        },
        saveGuestCount() {
            if (this.itineraryGuestCount > 0) {
                closeGuestCountDialog();
                openPlaceAttractionPickerDialog();
            }
        },
        onGuestCountChange(event) {
            let guestCount = event.target.value;
            this.itineraryList.forEach((itinerary) => {
                itinerary.guestCount = guestCount;
            });
            this.generatePackageRate();
        },
        addHotel(itinerary, elementType) {

            let selectedDay = itinerary.day;
            this.selectedItinerary = itinerary;
            this.selectedElementType = elementType;

            if (this.itineraryGuestCount == 0) {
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
                hotel.budget = this.itineraryGuestCount * parseFloat(hotelClass.rate_per_person);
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
               itinerary.hotelBudget = this.itineraryHotelBudget;
               try{
                  let hotelArr = this.selectedHotelClass.hotelListStr.split(",");
                  for (var i = 0; i <  hotelArr.length; i++) {
                     console.log(hotelArr[i]);
                     let hotelObj = {};
                     hotelObj.title = hotelArr[i];
                     hotelObj.isEdit = false;
                     hotelObj.label = "Hotel";
                     itinerary.hotelList.push(hotelObj);
                  }
  

                   console.log(itinerary.hotelList);
               }catch(e) {
                    console.log( this.selectedHotelClass);
               }
            }

          });
          closeHotelPickerDialog(); 
          this.resetSelection();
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
            this.selectedHotelBudget = parseFloat(hotelClass.budget);
            this.itineraryHotelBudget =  this.selectedHotelBudget;

        },
        removeHotel(item, index){
            this.itineraryList.forEach((itinerary) => {
                if (itinerary.day == item.day) {
                    itinerary.hotelList.splice(index, 1);
                }
            });
            this.generatePackageRate();
        },
        addActivity(itinerary, elementType) {

            let selectedDay = itinerary.day;
            this.selectedItinerary = itinerary;
            this.selectedElementType = elementType;

            if (this.itineraryGuestCount == 0) {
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
                        transportation.label = "transportation";
                        itinerary.transportationList.push(transportation);
                    });


                    this.selectedPickUpLocations.forEach((location) => {
                        location.label = "PickUp";
                        itinerary.pickUpLocationList.push(location);
                    });


                    this.itineraryElementList.forEach((activity) => {

                        if (activity.isCheck && activity.label == "activity") {
                            if (!itineraryLocations.includes(activity.location)) {
                                itineraryLocations.push(activity.location);
                            }
                            itinerary.activityList.push(activity);
                        }
                    });


                    this.selectedDropOffLocations.forEach((location) => {
                        location.label = "DropOff";
                        itinerary.dropOffLocationList.push(location);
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
            //this.refreshItineraryItems();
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

                }
            });
            this.generatePackageRate();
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
        getModifiedActivityList() {

            this.locations = [];
            this.placeAttractionList.forEach((attraction1) => {
                if (!this.locations.includes(attraction1.location)) {
                    this.locations.push(attraction1.location);

                    let subtitle = {};
                    subtitle.title = attraction1.location;
                    subtitle.description = attraction1.location + " Tour";
                    subtitle.label = "header";
                    subtitle.isCheck = false;

                    this.itineraryElementList.push(subtitle);

                    this.placeAttractionList.forEach((attraction2) => {

                        if (attraction1.location == attraction2.location) {
                            attraction2.label = "activity";
                            attraction2.isCheck = false;
                            this.itineraryElementList.push(attraction2);
                        }
                    });
                }


            });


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

            return this.transportationServiceList.filter(transpo => {

                if (guestCount <= 3 && transpo.title == tour) {
                    return transpo.vehicle_type == "Car";
                } else
                if (guestCount >= 4 && guestCount <= 5 && transpo.title == tour) {
                    return transpo.vehicle_type == "SUV";
                } else
                if (guestCount >= 6 && guestCount <= 12 && transpo.title == tour) {
                    return transpo.vehicle_type == "Van";
                }

            });

        },
        generatePackageRate() {

            var guideFeeRate = 800;
            var driverFeeRate = 300;
            var agencyFee = 500;
            var hotelRate = {
                budget : 600,
                midRange : 900,
                highClass: 1500
            };

            this.itineraryBreakdown = {};
            this.itineraryBreakdown.breakdownList = [];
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
                    let transportationWiseRate = this.autoTransportationRateDetection(transportation.title, this.itineraryGuestCount);

                    let item = {}
                    item.title = transportationWiseRate[0].title;
                    item.rate = transportationWiseRate[0].rate;
                    item.rate_per_hour = transportationWiseRate[0].rate_per_hour;
                    breakdown.transportationList.push(item);
                    breakdown.transportation = breakdown.transportation + parseFloat(transportationWiseRate[0].rate);
                    
                    itinerary.transportationBudget = breakdown.transportation;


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
 
                    breakdown.entranceFee += (parseFloat(activity.entranceFee_local) + parseFloat(activity.environmentalFee)) * this.itineraryGuestCount;
                    breakdown.parking += parseFloat(activity.parkingFee);
                    
                    itinerary.activityBudget = breakdown.entranceFee
                });

                breakdown.guideFee = breakdown.guideFee + guideFeeRate;
                breakdown.driverFee = breakdown.driverFee + driverFeeRate;
                breakdown.agencyFee = breakdown.agencyFee + agencyFee;
                breakdown.total = breakdown.transportation + breakdown.entranceFee + breakdown.tollFee + breakdown.parking + breakdown.guideFee + breakdown.driverFee + breakdown.agencyFee + breakdown.others ;

                this.itineraryBreakdown.breakdownList.push(breakdown);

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
            this.itineraryBreakdown.packagePerPersonRate =  Math.round(this.itineraryBreakdown.packageNetRate / this.itineraryGuestCount);

        
            this.packageNetRate = this.itineraryBreakdown.packageNetRate.toLocaleString("en-US");
            this.packagePerPersonRate = this.itineraryBreakdown.packagePerPersonRate.toLocaleString("en-US");

            console.log( this.packagePerPersonRate);
            console.log(this.itineraryBreakdown);

        },
        generateAdvancePackageRate() {

            var guideFeeRate = 800;
            var driverFeeRate = 300;
            var agencyFee = 500;
            var hotelRate = {
                budget : 600,
                midRange : 900,
                highClass: 1500
            };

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
                      let transportationWiseRate = this.autoTransportationRateDetection(transportation.title, guestCount);

                      let item = {}
                      item.title = transportationWiseRate[0].title;
                      item.rate = transportationWiseRate[0].rate;
                      item.rate_per_hour = transportationWiseRate[0].rate_per_hour;
                      breakdown.transportationList.push(item);
                      breakdown.transportation = breakdown.transportation + parseFloat(transportationWiseRate[0].rate);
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

                  breakdown.guideFee = breakdown.guideFee + guideFeeRate;
                  breakdown.driverFee = breakdown.driverFee + driverFeeRate;
                  breakdown.agencyFee = breakdown.agencyFee + agencyFee;
                  breakdown.total = breakdown.transportation + breakdown.entranceFee + breakdown.tollFee + breakdown.parking + breakdown.guideFee + breakdown.driverFee + breakdown.agencyFee + breakdown.others ;

                  itineraryAdvance.breakdownList.push(breakdown);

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
              advanceRate.guestCount = guestCount + "guests";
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

            if (this.itineraryGuestCount == 0) {
                return alert("Please enter guest count.");
            }

            let save = {};
            save.title = this.itineraryTitle;
            save.endDate = getTourEndDate();
            save.startDate = getTourStartDate();
            save.guestCount = this.itineraryGuestCount;
            save.pickUpLocationList = this.pickUpLocationList;
            save.dropOffLocationList = this.dropOffLocationList;
            save.noteItemList = this.noteItemList;
            save.itineraryList = this.itineraryList;
            save.packageNetRate = this.packageNetRate;
            save.packagePerPersonRate = this.packagePerPersonRate;


            let data = JSON.stringify(save);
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
            return this.itineraryGuestCount > 1 ? this.itineraryGuestCount + " guests" : this.itineraryGuestCount + " guest";
        },
        generateTourInclusion() {

            this.itineraryInclusion = [];
            this.tourInclusionList.forEach((inclusion) => {

                if (!!Number(inclusion.isGeneral)) {
                    this.itineraryInclusion.push(inclusion);
                }

                this.itineraryList.forEach((itinerary) => {
                    itinerary.activityList.forEach((activity) => {
                        console.log(itinerary.location);
                        if (inclusion.attractionId == activity.id) {

                            this.itineraryInclusion.push(inclusion);
                        }
                    });

                });
            });

        },
        getTransportationBudget(itinerary){
            return itinerary.transportationBudget;
        },
        getActivityBudget(itinerary){
            return itinerary.activityBudget;
        },
        getHotelBudget(itinerary){
            return itinerary.hotelBudget;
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
            itineraryGuestCount: 2,
            itineraryGuestCountMin: 0,
            itineraryGuestCountMax: 0,
            itineraryAdvanceRateList: [],
            itineraryInclusion: [],
            itineraryItems: [],
            itineraryBreakdown: [],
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
            itineraryCount: 1,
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
            isEditId: null
        }
    },
    components: {

    }
});


function copyItineraryToClipboard(){
    let itineraryText = document.getElementById("GfGInput");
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

function initDatePicker() {


}


  $(document).ready(function() {


    $('#tourStartDate').datetimepicker({
        format: 'MMMM d, YYYY'
    });

    $('#tourEndDate').datetimepicker({
        format: 'MMMM d, YYYY'
    });

   /* $('#tourStartDate').on("change", function() {
        alert($(this).val()); 
    });*/

  });