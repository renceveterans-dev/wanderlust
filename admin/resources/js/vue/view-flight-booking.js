const { createApp } = Vue

var app = createApp({
    created() {

    },
    computed: {
        isTermsOfPaymentTotalValid() {
            const totalAmount = this.termsOfPaymentList.reduce((sum, item) => {
                return sum + (parseFloat(item.amount) || 0);
            }, 0);

            return totalAmount === (parseFloat(this.packageRateTotalAmount) || 0);
        }
    },
    mounted() {
        this.initiliaze();
        window.addEventListener('beforeunload', evt => {
            evt.preventDefault();
            evt.returnValue = true
        });
    },
    methods: {
        initiliaze() {
            itineraryModule.getTourCategoryList();
            itineraryModule.getAllPlaceAttractions();
            itineraryModule.getAllPlaceLocation();
            itineraryModule.getAllTransportationServices();
            itineraryModule.getAllTourInclusions();
            itineraryModule.getAllHotelClass();
            itineraryModule.getAllSpecialTour();
            itineraryModule.getBooking();

            initPackageItems();
            initializeDatePickers();
            initPackageRate();
        },
        getGuestCount() {
            return parseInt(this.itineraryGuestCount.adult) + parseInt(this.itineraryGuestCount.child) + parseInt(this.itineraryGuestCount.infant);
        },
        getDuplicateGuestCount() {
            return parseInt(this.duplicateGuestCount.adult) + parseInt(this.duplicateGuestCount.child) + parseInt(this.duplicateGuestCount.infant);
        },
        getFilteredHotelClassList(){
            let filteredHotelClassList = this.itineraryHotelClassList;
            filteredHotelClassList = this.filteredByTourCategory(filteredHotelClassList);

            return filteredHotelClassList;
        },
        getFilteredActivityList() {
            let filteredActivityList = this.itineraryActivityList;
            filteredActivityList = this.filteredByTourCategory(filteredActivityList);

            return filteredActivityList;
        },
        getFilteredTransportationServiceList() {
            let filteredTransportationServiceList = this.transportationServiceList;
            filteredTransportationServiceList = this.filteredByGuestsCountList(filteredTransportationServiceList);
            filteredTransportationServiceList = this.filteredByTourCategory(filteredTransportationServiceList);

            return filteredTransportationServiceList;
        },
        filteredByGuestsCountList(transportationList){
            let filteredByGuestsCountList = transportationList
                .filter(transpo => {
                    if (this.getGuestCount() <= 3) {
                        return transpo.vehicle_type == "Car";
                    } else
                    if (this.getGuestCount() >= 4 && this.getGuestCount() <= 5) {
                        return transpo.vehicle_type == "SUV";
                    } else
                    if (this.getGuestCount() >= 6 && this.getGuestCount() <= 12) {
                        return transpo.vehicle_type == "Van";
                    } else
                    if (this.getGuestCount() >= 13 && this.getGuestCount() <= 14) {
                        return (transpo.vehicle_type == "Van" || transpo.vehicle_type == "Car");
                    } else
                    if (this.getGuestCount() >= 15 && this.getGuestCount() <= 17) {
                        return (transpo.vehicle_type == "Van" || transpo.vehicle_type == "SUV");
                    } else
                    if (this.getGuestCount() >= 18) {
                        return (transpo.vehicle_type == "Van" || transpo.vehicle_type == "Van");
                    }
                });
            return filteredByGuestsCountList;
        },
        filteredByTourCategory(transportationList){
            let filteredByTourCategoryList = transportationList.filter(item => {
                    if (this.itineraryCategoryId == 3) {
                        return item.tourCategoryId == "1" || item.tourCategoryId == "2";
                    } else {
                        return item.tourCategoryId == this.itineraryCategoryId+"";
                    }
                });
            return filteredByTourCategoryList;
        },
        onChangeItineraryList(data) {
            this.itineraryList = data;
            initPackageRate();
        },
        onSelectItinerary(data) {
            this.selectedItinerary = data;
        },
        convertStringToJson(value) {
            try{
                return JSON.parse(value.replace("\\", ""));
            }catch(e){
                return {};
            }
        },
        saveGuestCount() {
            console.log(this.currentAction);
            if (this.getGuestCount() > 0) {
                closeGuestCountDialog();
                if (this.currentAction == "Add Hotel") {
                    openHotelPickerDialog();
                } else
                if (this.currentAction == "Add Transporation") {
                    openPlaceAttractionPickerDialog();
                }
            }
        },
        checkGuestCount(event) {
            if (this.getGuestCount() >= MAX_GUEST_COUNT) {
                event.preventDefault();
            }
        },
        onGuestCountChange(event) {
            let itemCount = parseInt(event.target.value);
            if (event.target.id == "adult") {
                this.maxAdultCount = MAX_GUEST_COUNT - this.getGuestCount() + itemCount;
                this.maxChildCount = MAX_GUEST_COUNT - this.getGuestCount();
                this.maxInfantCount = MAX_GUEST_COUNT - this.getGuestCount();
            }
            if (event.target.id == "child") {
                this.maxChildCount = MAX_GUEST_COUNT - this.getGuestCount() + itemCount;
                this.maxAdultCount = MAX_GUEST_COUNT - this.getGuestCount();
                this.maxInfantCount = MAX_GUEST_COUNT - this.getGuestCount();
            }
            if (event.target.id == "infant") {
                this.maxInfantCount = MAX_GUEST_COUNT - this.getGuestCount() + itemCount;
                this.maxAdultCount = MAX_GUEST_COUNT - this.getGuestCount();
                this.maxChildCount = MAX_GUEST_COUNT - this.getGuestCount();
            }
            this.itineraryList.forEach((itinerary) => {
                itinerary.guestCount = this.getGuestCount();
            });
            initPackageRate();
        },
        confirmedHotel() {

            this.itineraryList.forEach((itinerary) => {
                if (itinerary.day == this.selectedItinerary.day) {
                    itinerary.hotelClass = this.selectedHotelClass;
                    itinerary.hotelRate = this.itineraryHotelBudget/this.getGuestCount();
                    itinerary.hotelBudget = this.itineraryHotelBudget;

                    try {
                        let hotelArr = this.selectedHotelClass.hotelListStr.split(",");
                        for (var i = 0; i < hotelArr.length; i++) {
                            let hotelObj = {};
                            hotelObj.title = hotelArr[i];
                            hotelObj.rate = this.itineraryHotelBudget;
                            hotelObj.isEdit = false;
                            hotelObj.label = "Hotel";
                            itinerary.hotelList.push(hotelObj);
                        }
                    } catch (e) {
                        console.log("error: " + this.selectedHotelClass);
                    }
                }

            });
            closeHotelPickerDialog();
            this.resetSelection();
            initPackageRate();
        },
        increaseHotelBudget() {
            this.itineraryHotelBudget += 100;
        },
        decreaseHotelBudget() {
            if ((this.itineraryHotelBudget - 100) >= this.selectedHotelBudget) {
                this.itineraryHotelBudget -= 100;
            }
        },
        onSelectHotelClass(event, hotelClass) {
            let value = event.target.value;
            this.selectedHotelClass = hotelClass;
            this.selectedHotelBudget = parseFloat(hotelClass.rate);
            this.itineraryHotelBudget = this.getGuestCount() * this.selectedHotelBudget;

        },
        confirmActivity() {
            this.itineraryList.forEach((itinerary) => {
                if (itinerary.day == this.selectedItinerary.day) {
                    let itineraryLocations = [];

                    this.selectedTransportation.forEach((transportation) => {
                        let item = transportation;
                        item.label = "transportation";
                        itinerary.transportationList.push(item);
                    });


                    this.selectedPickUpLocations.forEach((location) => {
                        let item = this.convertStringToJson(JSON.stringify(location));
                        item.title = "- Pickup from "+ location.title;
                        item.label = "PickUp";
                        item.id = Math.floor(Math.random() * 1000000);
                        //itinerary.pickUpLocationList.push(item);
                        itinerary.activityList.splice(0, 0, item);
                    });

                    this.itineraryActivityList.forEach((activity) => {
                        let item = this.convertStringToJson(JSON.stringify(activity));
                        item.id = Math.floor(Math.random() * 1000000);

                        if (item.isCheck && item.label == "activity") {
                            if (!itineraryLocations.includes(item.location)) {
                                itineraryLocations.push(item.location);
                            }
                            itinerary.activityList.push(item);
                            if(item.notes != "" && item.notes != null){
                                itinerary.noteItemList.push(item.notes);
                            }
                        }
                    });

                    this.selectedDropOffLocations.forEach((location) => {
                        let item = this.convertStringToJson(JSON.stringify(location));
                        item.title = "- Drop off to "+ location.title;
                        item.label = "DropOff";
                        item.id = Math.floor(Math.random() * 1000000);
                        //itinerary.dropOffLocationList.push(item);
                        itinerary.activityList.push(item);
                    });

                    itinerary.locations = itineraryLocations;

                }
            });
            this.resetSelection();
            closePlaceAttractionPickerDialog();
            initPackageRate();
        },
        resetSelection() {
            this.selectedTransportation = [];
            this.selectedItinerary = [];
            this.selectedPickUpLocations = [];
            this.selectedHotelClass = null;
            this.itineraryHotelBudget = 0;
            this.selectedDropOffLocations = [];
            this.itineraryActivityList.forEach((item) => {
                item.isCheck = false;
            });

            let temp = JSON.stringify(this.itineraryList);
            this.itineraryList = this.convertStringToJson(temp);
            this.updateItineraryList();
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
                    subtitle.tourCategoryId = header.categoryId;

                    var temp = Object.assign({}, subtitle);
                    this.itineraryElementList.push(temp);
                    this.placeAttractionList.forEach((attraction) => {

                        if (header.location == attraction.location) {

                            const activity = {};
                            activity.id = attraction.id;
                            activity.attractionId = attraction.id;
                            activity.title = attraction.title;
                            activity.description = attraction.description;
                            activity.entranceFee_local = attraction.entranceFee_local;
                            activity.entranceFee_foreign = attraction.entranceFee_foreign;
                            activity.parkingFee = attraction.parkingFee;
                            activity.environmentalFee = attraction.environmentalFee;
                            activity.location = attraction.location;
                            activity.isCheck = attraction.isCheck;
                            activity.code = attraction.code;
                            activity.notes = attraction.notes;
                            activity.label = "activity";
                            activity.isCheck = false;
                            activity.tourCategoryId = header.categoryId;

                            var temp = Object.assign({}, activity);

                            this.itineraryElementList.push(temp);
                        }
                    });
                }
            });
            //this.itineraryActivityList = Object.assign({}, this.itineraryElementList);
            this.itineraryActivityList = this.convertStringToJson(JSON.stringify(this.itineraryElementList));
        },
        convertStringToJson(value) {
            return JSON.parse(value.replace("\\", ""));
        },
        onSelectLocationGroup(event) {
            let location = event.target.value;
            let checked = event.target.checked;
            console.log(location+"|"+checked);

            this.itineraryActivityList.forEach((activity) => {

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

            let tourId = tour.id;
            let tourName = tour.title;

            return this.transportationServiceList.filter(transpo => {
                if(transpo.title.includes("Boat")){
                    //console.log("HAS BOAT");
                    if (guestCount <= 4 && (transpo.id == tourId || transpo.title == tourName)) {
                        return transpo.vehicle_type == "Car";
                    } else
                    if (guestCount >= 5 && guestCount <= 6 && (transpo.id == tourId || transpo.title == tourName)) {
                        return transpo.vehicle_type == "SUV";
                    } else
                    if (guestCount >= 7 && guestCount <= 10 && (transpo.id == tourId || transpo.title == tourName)) {
                        return transpo.vehicle_type == "Van";
                    } else 
                    if (guestCount >= 11 && (transpo.id == tourId || transpo.title == tourName)) {
                        return transpo.vehicle_type == "Van";
                    }
                }else{
                    if (guestCount <= 3 && (transpo.id == tourId || transpo.title == tourName)) {
                        return transpo.vehicle_type == "Car";
                    } else
                    if (guestCount > 3 && guestCount < 6 && (transpo.id == tourId || transpo.title == tourName)) {
                        return transpo.vehicle_type == "SUV";
                    } else
                    if (guestCount >= 6 && guestCount <= 12 && (transpo.id == tourId || transpo.title == tourName)) {
                        return transpo.vehicle_type == "Van";
                    } else 
                    if (guestCount > 12 && (transpo.id == tourId || transpo.title == tourName)) {
                        return transpo.vehicle_type == "Van";
                    }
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
            this.itineraryBreakdown.packagePerPersonRate = 0;

            this.itineraryList.forEach((itinerary, index) => {

                let breakdown = {};
                breakdown.day = "Day " + index + 1;
                breakdown.title = itinerary.title;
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
                itinerary.date = this.setItineraryDate(index);


                itinerary.transportationList.forEach((transportation) => {
                    try{
                        if (this.getGuestCount() <= 12) {
                            let transportationWiseRate = this.autoTransportationRateDetection(transportation, this.getGuestCount());

                            let item = {}
                            item.title = transportationWiseRate[0].title;
                            item.rate = transportationWiseRate[0].rate;
                            item.rate_per_hour = transportationWiseRate[0].rate_per_hour;
                            item.vehicle_type = transportationWiseRate[0].vehicle_type;
                            item.categoryId = transportationWiseRate[0].tourCategoryId;
                            item.label = transportationWiseRate[0].label;
                            breakdown.transportationList.push(item);
                            breakdown.transportation = breakdown.transportation + parseFloat(transportationWiseRate[0].rate);

                            itinerary.transportationBudget = breakdown.transportation;
                        } else {
                            let item = {}
                            item.title = transportation.title;
                            item.rate = transportation.rate;
                            item.rate_per_hour = transportation.rate_per_hour;
                            item.vehicle_type = transportation.vehicle_type;
                            item.categoryId = transportation.tourCategoryId;
                            item.label = transportation.label;
                            breakdown.transportationList.push(item);
                            breakdown.transportation = breakdown.transportation + parseFloat(transportation.rate);

                            itinerary.transportationBudget = breakdown.transportation;
                        }
                    }catch(e){
                        console.log(e);
                         let item = {}
                        item.title = transportation.title;
                        item.rate = transportation.rate;
                        item.rate_per_hour = transportation.rate_per_hour;
                        item.vehicle_type = transportation.vehicle_type;
                        item.categoryId = transportation.tourCategoryId;
                        item.label = transportation.label;
                        breakdown.transportationList.push(item);
                        breakdown.transportation = breakdown.transportation + parseFloat(transportation.rate);

                        itinerary.transportationBudget = breakdown.transportation;
                    }


                });

                itinerary.activityList.forEach((activity) => {

                    if(activity !=  null){
                        if(activity.label == "activity"){
                            let item = {}
                            item.title = activity.title;
                            item.rate = activity.entranceFee_local;
                            item.parking = activity.parkingFee;
                            item.others = activity.environmentalFee;
                            item.code = activity.code;
                            item.categoryId = activity.tourCategoryId;
                            breakdown.entranceFeeList.push(item);
    
                            if (activity.title == "10,000 Roses Cafe and Restaurant") {
                                breakdown.tollFee += 180;
                                breakdown.transportation += 700;
                            }
    
                            breakdown.entranceFee += (parseFloat(activity.entranceFee_local) + parseFloat(activity.environmentalFee)) * this.getGuestCount();
                            breakdown.parking += parseFloat(activity.parkingFee);
    
                            itinerary.activityBudget = breakdown.entranceFee;
    
                            this.checkSpecialTour(activity);
                        }
                    }
                });

                itinerary.guideFeeList.forEach((guide) => {
                    itinerary.guideFeeBudget = breakdown.guideFee + parseFloat(guide.guideFee);
                    breakdown.guideFee = itinerary.guideFeeBudget;
                });

                itinerary.driverFeeList.forEach((driver) => {
                    itinerary.driverFeeBudget = breakdown.driverFee + parseFloat(driver.driverFee);
                    breakdown.driverFee = itinerary.driverFeeBudget
                });


                breakdown.hotel += parseFloat(itinerary.hotelRate*this.getGuestCount());
                breakdown.agencyFee = breakdown.agencyFee + agencyFee;
                breakdown.total = breakdown.hotel + breakdown.transportation + breakdown.entranceFee + breakdown.tollFee + breakdown.parking + breakdown.guideFee + breakdown.driverFee + breakdown.agencyFee + breakdown.others;
                breakdown.tour = itinerary.tour;
                breakdown.day = itinerary.day;

                this.itineraryBreakdown.breakdownList.push(breakdown);

            });

            this.activeSpecialTour.forEach((item) => {
                let specialTourItem = this.getSpecialTourData(item);
                if (specialTourItem) {
                    this.itineraryBreakdown.specialTour += parseFloat(specialTourItem.rate);
                    this.itineraryBreakdown.specialTourList.push(specialTourItem);
                }
            });

            this.itineraryBreakdown.breakdownList.forEach((item) => {
                this.itineraryBreakdown.total += parseFloat(item.total);
                this.itineraryBreakdown.hotel += parseFloat(item.hotel);
                this.itineraryBreakdown.transportation += parseFloat(item.transportation);
                this.itineraryBreakdown.entranceFee += parseFloat(item.entranceFee);
                this.itineraryBreakdown.parking += parseFloat(item.parking);
                this.itineraryBreakdown.guideFee += parseFloat(item.guideFee);
                this.itineraryBreakdown.driverFee += parseFloat(item.driverFee);
                this.itineraryBreakdown.agencyFee += parseFloat(item.agencyFee);
            });

            this.itineraryBreakdown.packageNetRate = this.itineraryBreakdown.total;
            this.itineraryBreakdown.packagePerPersonRate = Math.round(this.itineraryBreakdown.packageNetRate / this.getGuestCount());

            this.packageNetRate = this.itineraryBreakdown.packageNetRate;
            this.packagePerPersonRate = this.itineraryBreakdown.packagePerPersonRate;
            console.log("breakdown Generated");
            console.log(this.itineraryBreakdown);

            this.generateCebuBreakdown();

        },
        generateAdvancePackageRate() {

            var guideFeeRate = GUIDE_FEE_RATE;
            var driverFeeRate = DRIVER_ALLOWANCE;
            var agencyFee = AGENCY_FEE;
            var hotelRate = HOTEL_RATE;

            this.itineraryAdvanceRateList = [];

            if (this.itineraryGuestCountMin == 0 || this.itineraryGuestCountMax == 0) {
                alert("Invalid Guest count range.")
            }

            if (this.itineraryGuestCountMin == this.itineraryGuestCountMax) {
                alert("Invalid Guest count range.")
            }

            for (let guestCount = this.itineraryGuestCountMin; guestCount <= this.itineraryGuestCountMax; guestCount++) {

                let itineraryAdvance = {};
                itineraryAdvance.breakdownList = []
                itineraryAdvance.specialTourList = [];
                itineraryAdvance.specialTour = 0;;
                itineraryAdvance.transportation = 0;
                itineraryAdvance.entranceFee = 0;
                itineraryAdvance.total = 0;
                itineraryAdvance.hotel = 0;
                itineraryAdvance.parking = 0;
                itineraryAdvance.guideFee = 0;
                itineraryAdvance.driverFee = 0;
                itineraryAdvance.packageNetRate = 0;
                itineraryAdvance.agencyFee = 0;
                itineraryAdvance.packagePerPersonRate = 0;

                this.itineraryList.forEach((itinerary, index) => {

                    let breakdown = {};
                    breakdown.day = "Day " + index + 1;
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
                    itinerary.date = this.setItineraryDate(index);

                    itinerary.transportationList.forEach((transportation) => {
                        try{
                            if (guestCount <= 12) {
                                let transportationWiseRate = this.autoTransportationRateDetection(transportation, guestCount);

                                let item = {}
                                item.title = transportationWiseRate[0].title;
                                item.rate = transportationWiseRate[0].rate;
                                item.rate_per_hour = transportationWiseRate[0].rate_per_hour;
                                item.vehicle_type = transportationWiseRate[0].vehicle_type;
                                item.categoryId = transportationWiseRate[0].tourCategoryId;
                                item.label = transportationWiseRate[0].label;
                                breakdown.transportationList.push(item);
                                breakdown.transportation = breakdown.transportation + parseFloat(transportationWiseRate[0].rate);

                                itinerary.transportationBudget = breakdown.transportation;

                                console.log(itinerary.transportationBudget +"|"+item.vehicle_type );
                            } else {
                                let item = {}
                                item.title = transportation.title;
                                item.rate = transportation.rate;
                                item.rate_per_hour = transportation.rate_per_hour;
                                item.vehicle_type = transportation.vehicle_type;
                                item.categoryId = transportation.tourCategoryId;
                                item.label = transportation.label;
                                breakdown.transportationList.push(item);
                                breakdown.transportation = breakdown.transportation + parseFloat(transportation.rate);

                                itinerary.transportationBudget = breakdown.transportation;
                                console.log(itinerary.transportationBudget +"|"+item.vehicle_type );
                            }
                        }catch(e){
                            console.log(e);
                            let item = {}
                            item.title = transportation.title;
                            item.rate = transportation.rate;
                            item.rate_per_hour = transportation.rate_per_hour;
                            item.vehicle_type = transportation.vehicle_type;
                            item.categoryId = transportation.tourCategoryId;
                            item.label = transportation.label;
                            breakdown.transportationList.push(item);
                            breakdown.transportation = breakdown.transportation + parseFloat(transportation.rate);

                            itinerary.transportationBudget = breakdown.transportation;
                        }
                        
                    });

                    console.log(itinerary.transportationBudget)

                    itinerary.activityList.forEach((activity) => {

                        if(activity.label == "activity"){

                            let item = {}
                            item.title = activity.title;
                            item.rate = activity.entranceFee_local;
                            item.parking = activity.parkingFee;
                            item.others = activity.environmentalFee;
                            item.code = activity.code;
                            item.categoryId = activity.tourCategoryId;
                            breakdown.entranceFeeList.push(item);

                            if (activity.title == "10,000 Roses Cafe and Restaurant") {
                                breakdown.tollFee += 180;
                                breakdown.transportation += 700;
                            }

                            breakdown.entranceFee += (parseFloat(activity.entranceFee_local) + parseFloat(activity.environmentalFee)) * guestCount;
                            breakdown.parking += parseFloat(activity.parkingFee);

                            itinerary.activityBudget = breakdown.entranceFee;

                            this.checkSpecialTour(activity);
                        }

                    });


                    itinerary.guideFeeList.forEach((guide) => {
                        itinerary.guideFeeBudget = breakdown.guideFee + parseFloat(guide.guideFee);
                        breakdown.guideFee = itinerary.guideFeeBudget;
                    });

                    itinerary.driverFeeList.forEach((driver) => {
                        itinerary.driverFeeBudget = breakdown.driverFee + parseFloat(driver.driverFee);
                        breakdown.driverFee = itinerary.driverFeeBudget
                    });

                    console.log("Hotel Rate:"+itinerary.hotelRate);
                    breakdown.hotel += parseFloat(itinerary.hotelRate*guestCount);
                    breakdown.agencyFee = breakdown.agencyFee + agencyFee;
                    breakdown.total = breakdown.hotel + breakdown.transportation + breakdown.entranceFee + breakdown.tollFee + breakdown.parking + breakdown.guideFee + breakdown.driverFee + breakdown.agencyFee + breakdown.others;
                    breakdown.tour = itinerary.tour;
                    breakdown.day = itinerary.day;

                    itineraryAdvance.breakdownList.push(breakdown);

                });


                this.activeSpecialTour.forEach((item) => {
                    let specialTourItem = this.getSpecialTourData(item);
                    if (specialTourItem) {
                        itineraryAdvance.specialTour += parseFloat(specialTourItem.rate);
                        itineraryAdvance.specialTourList.push(specialTourItem);
                    }
                });

                itineraryAdvance.breakdownList.forEach((item) => {

                    itineraryAdvance.total += parseFloat(item.total);
                    itineraryAdvance.hotel += parseFloat(item.hotel);
                    itineraryAdvance.transportation += parseFloat(item.transportation);
                    itineraryAdvance.entranceFee += parseFloat(item.entranceFee);
                    itineraryAdvance.parking += parseFloat(item.parking);
                    itineraryAdvance.guideFee += parseFloat(item.guideFee);
                    itineraryAdvance.driverFee += parseFloat(item.driverFee);
                    itineraryAdvance.agencyFee += parseFloat(item.agencyFee);

                });

                itineraryAdvance.packageNetRate = itineraryAdvance.total;
                itineraryAdvance.packagePerPersonRate = Math.round(itineraryAdvance.packageNetRate / guestCount);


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
        saveAsPackage() {

            if (this.itineraryTitle == "") {
                return alert("Please enter title.");
            }

            if (this.itineraryList.length == 0) {
                return alert("No itinerary to save.");
            }

            let save = {};
            save.title = this.itineraryTitle;
            save.pickUpLocationList = this.pickUpLocationList;
            save.dropOffLocationList = this.dropOffLocationList;
            save.noteItemList = this.noteItemList;
            save.itineraryList = this.itineraryList;
            save.itineraryAdvanceRateList = this.itineraryAdvanceRateList;

            let data = JSON.stringify(save);
            console.log("saving quotation . . . .");
            console.log(save);
            axios('rest/api_save_package.php', {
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
            save.itineraryAdvanceRateList = this.itineraryAdvanceRateList;
            save.packageNetRate = this.packageNetRate;
            save.packagePerPersonRate = this.packagePerPersonRate;


            console.log("saving quotation . . . .");
            console.log(save);

            // Using apiAgent.post and passing the 'save' object directly
            apiAgent.post('rest/api_save_quotation.php', save)
                .then((response) => {
                    console.log(response);
                    showToastPosition('top-right');
                })
                .catch((e) => {
                    console.error("Error saving quotation:", e);
                });
        },
        openAdvanceGenrateRatesDialog() {
            openAdvanceGenrateRatesDialog();
        },
        closeAdvanceGenrateRatesDialog() {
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
                tourTitle = tourLength + "D" + (tourLength - 1) + "N" + " " +  this.getTourCategoryById(this.itineraryCategoryId);
            } else {
                tourTitle = tourLength + "D" + " " + this.getTourCategoryById(this.itineraryCategoryId);
            }
            return tourTitle;
        },
        generateTourHotelName() {
            let hotelName = "";
            this.itineraryList.forEach((itinerary) =>{
                if(itinerary.hotelClass.hotelListStr != null && itinerary.hotelClass.hotelListStr != ""){
                    hotelName = itinerary.hotelClass.hotelListStr;
                }
            });
            return hotelName;
        },
        diplayHotel(itinerary, hotel, index) {
            if (index != (itinerary.hotelList.length - 1)) {
                return hotel.title + ", ";
            } else {
                return hotel.title;
            }
        },
        setItineraryDate(index) {
            if (getTourStartDate() != "") {
                return moment(getTourStartDate()).add('days', index).format('MMMM D, YYYY');
            } else {
                return "";
            }
        },
        isDateDisplay() {
            if (getTourStartDate() != "" && getTourEndDate() != "") {
                return true
            } else {
                return false;
            }
        },
        getTourDate() {
            return getTourStartDate() + " - " + getTourEndDate();
        },
        getNumberOfGuests() {
            return this.getGuestCount() > 1 ? this.getGuestCount() + " guests" : this.getGuestCount() + " guest";
        },
        getTourTitle(itinerary) {
            let defaultTourTitle = "";
            if (itinerary.tour != "") {
                return itinerary.tour;
            } else {
                itinerary.locations.forEach((location) =>{
                    if (defaultTourTitle == "") {
                        defaultTourTitle = location;
                    } else {
                        defaultTourTitle = defaultTourTitle + " + " + location;
                    }
                });
                return defaultTourTitle;
            }
        },
        async generateTourInclusion() {

            this.itineraryInclusion = [];
            this.hotelAccommodationCount = 0;
            let temp = [];
            let filteredTourInclusionList = this.filteredByTourCategory(this.tourInclusionList);
            console.log("filteredTourInclusionList");
            console.log(filteredTourInclusionList);
            filteredTourInclusionList.forEach((inclusion) => {

                if (Number(inclusion.isGeneral) == 1) {

                    if (Number(inclusion.id) == 13 || Number(inclusion.id) == 14) {
                        if (this.itineraryList.length == 1) {
                            let locations = this.itineraryList[0].locations;
                            if (locations.includes("Cebu City") && locations.length == 1 && Number(inclusion.id) == 13) {
                                this.itineraryInclusion.push(inclusion);
                            } else {
                                this.itineraryInclusion.push(inclusion);
                            }
                        }
                    } else {
                        if(!temp.includes(inclusion.title)){
                            temp.push(inclusion.title);
                            this.itineraryInclusion.push(inclusion);
                        }
                    }

                }

                this.itineraryList.forEach((itinerary) => {
                    itinerary.activityList.forEach((activity) => {
                       // console.log("1. "+activity.title + "|"+activity.attractionId)
                        if(activity != null){
                            if(activity.attractionId){
                                if (inclusion.attractionId == activity.attractionId) {
                                    if(!temp.includes(inclusion.title)){
                                        temp.push(inclusion.title);
                                        this.itineraryInclusion.push(inclusion);
                                    }
                                }
                            }else{
                                // console.log("Undefined Id. "+activity.title + "")
                            }
                        }                       
                    });

                });
            });


            this.itineraryList.forEach((itinerary) => {
                if(itinerary.hotelBudget > 0){
                    this.hotelAccommodationCount++;
                }
            });

            if(this.hotelAccommodationCount > 0){
                let hotelInclusion = {};
                hotelInclusion.id = '2';
                hotelInclusion.title = this.hotelAccommodationCount +" Night(s) Hotel Accommodation";
                hotelInclusion.description = this.hotelAccommodationCount +" Night(s) Hotel Accommodation";
                hotelInclusion.label = '';
                hotelInclusion.isGeneral = '0';
                hotelInclusion.attractionId = '0';
                hotelInclusion.orderBy = '0;'

                if(!temp.includes(hotelInclusion.title)){
                    temp.push(hotelInclusion.title);
                    this.itineraryInclusion.push(hotelInclusion);
                    console.log(this.itineraryInclusion);
                }
            }
            
        },
        getDatePickersInitialized() {
            initializeDatePickers();
        },
        displayPackageRate() {
            return this.packageNetRate.toLocaleString("en-US");
        },
        displayPerPersonRate() {
            return this.packagePerPersonRate.toLocaleString("en-US");
        },
        displayItineraryGuestCount(item){
            return "Adult: "+item.adult+", Child/Senior: "+item.child+", Infant: "+item.infant;
        },
        displayBookingReference(number){
            number = number.toString();

            while(number.length < 4) {
                number = "0" + number;
            }

            let str = (MD5.generate(number)+"").substring(0,7).toUpperCase();
             return str;
        },
        copyItineraryToClipboard() {
            //opyItineraryToClipboard2();
             let html = document.getElementById("itinerary-summary");
            const clipboardItem = new ClipboardItem({
                "text/plain": new Blob(
                    [html.innerText], { type: "text/plain" }
                ),
                "text/html": new Blob(
                    [html.outerHTML], { type: "text/html" }
                ),
            });

            navigator.clipboard.write([clipboardItem]);
        },
        checkSpecialTour(activity) {
            if (activity.location == "Bantayan") {
                if (!this.activeSpecialTour.includes("Bantayan Tour")) {
                    this.activeSpecialTour.push("Bantayan Tour");
                    this.activeSpecialTourList = this.getSpecialTourData("Bantayan Tour");
                }
            }
        },
        getSpecialTourData(item) {

            if (this.getGuestCount() <= 12) {
                var specialTour = null;
                let specialTourRate = null;
                console.log(this.specialTourList);
                specialTour = this.specialTourList.filter(tour => {
                    return tour.title == item;
                });

                console.log(specialTour[0]);

                let data = {};
                if (specialTour.length > 0) {
                    specialTourRate = specialTour[0].rates.filter(tour => {
                        return tour.guest_count == this.getGuestCount();
                    });
                    data.title = specialTour[0].title;
                    data.guest_count = this.getGuestCount();
                    data.rate = specialTourRate[0].rate_per_pax
                }
                return data;

            }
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
            update.tourCategoryId = this.itineraryCategoryId;            

            try {
                // Await the apiAgent POST request, passing the 'update' object directly
                const response = await apiAgent.post('api_update_quotation.php', update);
                
                console.log("Quotation updated.", response);
                showToastPosition('top-right');
                
            } catch (e) {
                console.error("Error updating quotation:", e);
            }
        },
        openDuplicateQuotatationDialog() {
            openDuplicateQuotatationDialog();

            this.duplicateTitle = "";
            this.duplicateStartDate = this.itineraryStartDate;
            this.duplicateEndDate = this.itineraryEndDate;
        },
        closeDuplicateQuotatationDialog() {
            closeDuplicateQuotatationDialog();
        },
        async copyQuotation() {


            if (this.duplicateTitle == "") {
                return alert("Please enter title.");
            }

            if (this.getDuplicateGuestCount() == 0) {
                return alert("Please enter guest count.");
            }

            let save = {};
            save.title = this.duplicateTitle
            save.startDate = getDuplicateStartDate();
            save.endDate = getDuplicateEndDate();
            save.guestCount = this.getDuplicateGuestCount();
            save.adult = this.duplicateGuestCount.adult;
            save.child = this.duplicateGuestCount.child;
            save.infant = this.duplicateGuestCount.infant;
            save.itineraryList = this.itineraryList;
            save.packageNetRate = this.packageNetRate;
            save.packagePerPersonRate = this.packagePerPersonRate;
            save.tourCategoryId = this.itineraryCategoryId;
            console.log(save);

            try {
                // Await the apiAgent POST request, passing the 'save' object directly
                const response = await apiAgent.post('api_save_quotation.php', save);
                
                console.log("Quotation successfully duplicated.", response);
                closeDuplicateQuotatationDialog();
                showToastPosition('top-right');
                
                // Extracting the ID from the response structure
                let duplicatedId = response.data.data[0].id;
                
                // Redirecting after 2 seconds
                setTimeout(() => this.redirect(duplicatedId), 2000);
                
            } catch (e) {
                console.error("Error duplicating quotation:", e);
            }
        },
        redirect(id) {
            window.location.href = "view-itinerary.html?id=" + id;
        },
        proceedBook() {

            console.log("proceed booking..");

            this.validateBookingDetails();
            this.generateTourInclusion();

            let startDate = getTourEndDate();
            let endDate = getTourEndDate();

            if (!isTodayOrFuture(startDate)) {
                alert("Invalid tour start date.");
                return;
            }

            if (!moment(endDate).isSameOrAfter(startDate)) {
                alert("Invalid tour end date.");
                return;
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
            book.termsOfPaymentList = FLIGHT_TERMS_OF_PAYMENT_LIST;
            book.itineraryCount = this.itineraryList.length;
            book.guestName = "";
            book.guestEmail = "";
            book.guestPhone = "";
            book.tourCategoryId = this.itineraryCategoryId;

            book.status = "Active";


            console.log("saving booking . . . .");
            console.log(book);

            // Using apiAgent.post and passing the 'book' object directly
            apiAgent.post('api_save_booking.php', book)
                .then((response) => {
                    console.log(response);
                    showToastPosition('top-right');
                })
                .catch((e) => {
                    console.error("Error saving booking:", e);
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
        updateBooking() {

            console.log("Update booking..");
            this.validateBookingDetails();
            if(this.isBookingValidated){
                let book = {};

                book.id = this.id
                book.title = this.itineraryTitle;
                book.description = this.itineraryDescription;
                book.label = this.itineraryTitle;
                book.tourCategoryId = 0;
                book.tourTypeId = 0;
                book.itineraryBookingReference = this.itineraryBookingReference;
                //tour details

                if(this.itineraryList.length > 0){
                    let firstItinerary = this.itineraryList[0];
                    let lastItinerary = this.itineraryList[this.itineraryList.length - 1];
                    
                    book.flightArrival = firstItinerary.departureDateTime;
                    book.flightDeparture = lastItinerary.arrivalDateTime;
                }else{
                    book.flightArrival = null;
                    book.flightDeparture = null;
                }
                
                book.pickupTime = getPickupTime();
                book.dropoffTime = getDropoffTime();
                book.pickupLocation = this.pickupLocation;
                book.dropoffLocation = this.dropoffLocation;
                //event
                book.endDate = getTourEndDate();
                book.startDate = getTourStartDate();
                book.backgroundColor = getBackgroundColor();

                book.itineraryList = this.itineraryList;
                book.itineraryInclusion = this.itineraryInclusion;
                book.itineraryBreakdown = this.itineraryBreakdown;
                book.packageItemList = this.packageItemList;
                book.packageNetRate = this.packageNetRate;
                book.packagePerPersonRate = this.packagePerPersonRate;
                book.itineraryAdvanceRateList =  this.itineraryAdvanceRateList;
                book.guestCount = this.getGuestCount();
                book.adult = this.itineraryGuestCount.adult;
                book.child = this.itineraryGuestCount.child;
                book.infant = this.itineraryGuestCount.infant;
                book.guestName = this.itineraryGuestName;
                book.guestEmail = this.itineraryEmail;
                book.guestPhone = this.itineraryPhone;
                book.guestList = this.itineraryGuestList;
                book.remarks = this.itineraryRemarks;
                book.termsOfPaymentList = this.termsOfPaymentList;
                book.tourCategoryId = this.itineraryCategoryId;
                book.reports = this.transactionReportList;
                book.packageIncome = this.packageIncome;

                book.status = "Active";
                console.log("updating booking . . . .");
                console.log(book);

                // Using apiAgent.post and passing the 'book' object directly
                apiAgent.post('api_update_booking.php', book)
                    .then((response) => {
                        console.log(response);
                        
                        // Safely capture and assign the response data structure
                        this.itineraryData = response.data.data[0];
                        
                        showToastPosition('top-right');
                    })
                    .catch((e) => {
                        console.error("Error updating booking:", e);
                    });
                            }

         
           
        },
        validateBookingDetails() {
            let valid = validateBookingDetails();

            if(!this.isTermsOfPaymentTotalValid){
                valid = false;

                const targetElement = document.getElementById("statement-of-account-error-message");
                const element = document.getElementById("statement-of-account-error-message");
                const headerOffset = 400; // Change this to your header's height in pixels

                // Calculate the final position
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                // Scroll to the exact pixel location
                window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
                });


               //return alert("Statement of Acount seems not match.");
                
            }
            
            this.isBookingValidated = valid;
            console.log(valid);
        },
        addParticular(){
            let item = {};
            item.particular = "";
            item.rate = 1;
            item.quantity = 1;
            item.subtotal = 0;
            this.packageItemList.particulars.push(item);
            this.newPackageItemLoaded = false;

        },
        removeParticular(event, index){

            this.packageItemList.particulars.splice(index, 1);
             $(event.target).click();
        },
        addPTermsOFPaymentItem(){
            let item = {};
            item.title = "";
            item.status = 1;
            item.date = null;
            item.amount = 0;
            this.termsOfPaymentList.push(item);
        },
        removeTermsOFPaymentItem(event, index){
            this.termsOfPaymentList.splice(index, 1);
        },

        enableItineraryEditing(){
           if(this.itineraryEditingEnable){
                this.itineraryEditingEnable = false;
           }else{
                this.itineraryEditingEnable = true;
           }
        },
        initPackageItem(){
              initPackageItems();
        },
        getTotalPackageAmount(){
           return this.packageRateTotalAmount;
        },
        isPaid(item){
            if(item.status == "Paid"){
                return "paid-status"
            }else{

            }
        },
        printBooking(){

            try{
                this.itineraryData.itineraryList = this.convertStringToJson(this.itineraryData.itineraryList);
                this.itineraryData.itineraryAdvanceRateList =  this.convertStringToJson(this.itineraryData.itineraryAdvanceRateList);
                this.itineraryData.termsOfPaymentList =  this.convertStringToJson(this.itineraryData.termsOfPaymentList);
                this.itineraryData.packageItemList =  this.convertStringToJson(this.itineraryData.packageItemList);
                this.itineraryData.itineraryInclusion = this.convertStringToJson(this.itineraryData.itineraryInclusion);
            }catch(e){

            }

            let printData = "data"+this.id;

            localStorage.setItem(printData, JSON.stringify(this.itineraryData));

            let params = [
                'id=' + app._instance.data.id, 
                'title=' + app._instance.data.itineraryTitle,
                'itineraryCategoryId='+app._instance.data.itineraryCategoryId
            ].join('&');

            window.open("itinerary-ticket.html"+ "?" + params);
            return;
        },
        displayDate(date) {
            return moment(date).format('MMMM DD, YYYY');
        },
        displayDateTime(date) {
            return moment(date).format('MMMM DD, YYYY hh:mm A');
        },
        displayShortDate(date) {
            return moment(date).format('MM/DD/YYYY');
        },
        getTourCategoryById(id) {
            let description = "";
            let tourCartegoryArr = [];
            if (this.tourCategoryList.length == 0) {
                return "";
            }
            tourCartegoryArr = this.tourCategoryList.filter(tourCategory => tourCategory.id == id);
            description = tourCartegoryArr.length > 0 ? tourCartegoryArr[0].description : "";
            return description;
        },
        isItineraryNextLine(activityList, index){
            let isNextLine = false;
            if(index < activityList.length-1){
                let current = activityList[index];
                let next  = activityList[index+1];
                if(current.label == "activity" && next.label != "activity"){
                    isNextLine = true;       
                }
            }
            return isNextLine;
        },
        proceedSwitch(){
            var App = app._instance;
            closeSwitchItineraryDialog();
            App.ctx.$refs.itineraryBuilder.switchItinerary(this.newSelectedItineraryId);
            this.resetSelection();
            this.generatePackageRate();
        },
        updateItineraryList(){
            var App = app._instance;
            App.ctx.$refs.itineraryBuilder.itineraryList = App.data.itineraryList;
            console.log("itinerary Updated.");
        },
        generateCebuBreakdown(){
            let CEBU_ID = 1;
            let _guestCount = this.getGuestCount();
            let breakdownList = this.itineraryBreakdown.breakdownList;
            this.customBreakdown = [];


            let cebuBreakdown = {};
            cebuBreakdown.title = "Cebu Partner"
            cebuBreakdown.transportation = {};
            cebuBreakdown.transportation.transportationList = [];
            cebuBreakdown.transportation.subtotal = 0;

            cebuBreakdown.entrance = {};
            cebuBreakdown.entrance.entrancesList = [];
            cebuBreakdown.entrance.subtotal = 0;

            cebuBreakdown.finalExpense = 0;

            breakdownList.forEach((breakdown,  index) => {
                console.log(breakdown);
                let count = index +1;
                let breakdownItem = {};
                let _entranceFeeList = breakdown.entranceFeeList;
                let _transportationList = breakdown.transportationList;

                breakdownItem.day = "Day "+(count)+" | "+breakdown.tour;
                breakdownItem.entranceFeeList = [];
                breakdownItem.entranceFee = 0;
                breakdownItem.parking = 0;
                breakdownItem.subtotal = 0;

                _entranceFeeList.forEach((activity) => {
                    if(activity.categoryId == CEBU_ID){
                        let activityItem = {};
                        activityItem.title = activity.code +": Php"+activity.rate+" x"+_guestCount;
                        if(activity.rate != "0" || activity.rate != 0){
                            breakdownItem.entranceFeeList.push(activityItem);
                        }
                        breakdownItem.entranceFee += parseFloat(activity.rate)*_guestCount;
                        breakdownItem.parking += parseFloat(activity.parking);
                    }
                });

                breakdownItem.subtotal = breakdownItem.entranceFee + breakdownItem.parking ;
                cebuBreakdown.entrance.subtotal += breakdownItem.subtotal;

                
                _transportationList.forEach((trans) => {
                    if(trans.categoryId == CEBU_ID){
                        let transItem = {};
                        transItem.title = breakdownItem.day +": "+ trans.rate;
                        cebuBreakdown.transportation.transportationList.push(transItem);

                        cebuBreakdown.transportation.subtotal += parseFloat(trans.rate);
                    }
                });

                if(breakdownItem.subtotal != 0){
                    cebuBreakdown.entrance.entrancesList.push(breakdownItem);
                }

            });

            cebuBreakdown.finalExpense = cebuBreakdown.transportation.subtotal + cebuBreakdown.entrance.subtotal;

            this.customBreakdown.push(cebuBreakdown);

            return this.customBreakdown[0];

        },
        addGuestItem(){
            let item = {};
            item.guestName = "";
            item.age = "";
            item.gender = "";
            item.address = "";
            item.contact = "";
            this.itineraryGuestList.push(item);
        },
        removeGuestItem(event, index){
            this.itineraryGuestList.splice(index, 1);
            $(event.target).click();
        },
        addTransactionItem(){
            let item = {};
            item.bookingId = this.id;
            item.title = "";
            item.amount = 0;
            item.description = "";
            item.label = "";
            item.paymentType = "";
            item.type = "";
            item.category = "";
            item.remarks = "";
            item.subtotal = 0;
            this.transactionReportList.push(item);

        },
        removeTransactionItem(event, index){
            this.transactionReportList.splice(index, 1);
            $(event.target).click();
        },
        isAirfareAvailable(){
            if(this.flightArrivalRate > 0 && this.flightDepartureRate > 0){
                return true;
            }else{
                return false
            }              
        },
        displayPerPersonRateWithAirfare(){
            let totalWithAirfare = this.itineraryBreakdown.packagePerPersonRate + this.flightArrivalRate + this.flightDepartureRate;
            return totalWithAirfare.toLocaleString();
        },
        saveChanges(){
            this.updateBooking();
        },
        openSaveChangesDialog(){
            openSaveChangesDialog();
        },
        toggleFlightDetails(value){
            if(!value){
                this.isViewFlightDetails = false;
            }else{
                this.isViewFlightDetails = true;
            }

        },
        calculateStatementOfAccount(){
            this.packageItemList.particulars.forEach( item =>{
                this.this.packageItemList.packageRateTotalAmount == item.subtotal;
            });
            this.autoDistributePayment();
        },
        autoDistributePayment() {
            const packageTotal = Number(this.packageRateTotalAmount) || 0;

            const isReservationItem = (item) => {
                return item.title &&
                    item.title.toLowerCase().includes("reservation");
            };

            // Items that should stay fixed
            const fixedItems = this.termsOfPaymentList.filter(item => {
                return isReservationItem(item) && Number(item.amount) > 0;
            });

            // Items that can be auto-adjusted
            const adjustableItems = this.termsOfPaymentList.filter(item => {
                return !isReservationItem(item);
            });

            const fixedTotal = fixedItems.reduce((sum, item) => {
                return sum + (Number(item.amount) || 0);
            }, 0);

            const remainingBalance = packageTotal - fixedTotal;

            if (adjustableItems.length === 0) {
                return;
            }

            const perItemAmount = Math.floor(remainingBalance / adjustableItems.length);
            let remainder = remainingBalance % adjustableItems.length;

            adjustableItems.forEach(item => {
                item.amount = perItemAmount;

                if (remainder > 0) {
                    item.amount += 1;
                    remainder--;
                }
            });
        },
        
    },

    watch: {
        itineraryEditingEnable: function(newVal, oldval){
            console.log("Itinerary view change.");
            if(newVal){               
                itineraryModule.getBookingItineraryList();
            }
        }
    },
    data() {
        return {
            tourId: null,
            id: 0,
            page: "View Quotation",
            pageTitle: "View Quotation",
            itineraryData: {},
            itineraryTitle: "",
            itineraryDescription:"",
            itineraryStartDate: "",
            itineraryEndDate: "",
            itineraryBookingReference: "",
            itineraryEmail: "",
            itineraryPhone: "",
            itineraryGuestName: "",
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
            itineraryCategoryId: 1,
            itineraryGuestList: [],
            itineraryRemarks: "",
            duplicateTitle: "",
            duplicateStartDate: null,
            duplicateEndDate: null,
            duplicateGuestCount: 0,
            packageNetRate: 0,
            packagePerPersonRate: 0,
            packageRateTotalAmount: 0,
            packageIncome: 0,
            itineraryElementList: [],
            filteredItineraryElementList: [],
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
            noteItemList: [],
            itineraryHotelBudget: 0,
            itineraryHotelClassList: [],
            itineraryCount: 1,
            itineraryList: [],
            transportationServiceList: [],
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
            maxAdultCount: MAX_GUEST_COUNT,
            maxChildCount: MAX_GUEST_COUNT,
            maxInfantCount: MAX_GUEST_COUNT,
            editTourTitleId: null,
            activeSpecialTour: [],
            activeSpecialTourList: [],
            specialTourList: [],
            currentAction: null,
            packageItemList : {
                particulars : [],
                packageRateTotalAmount: 0
            },
            termsOfPaymentList : [],
            itineraryEditingEnable: false,
            flightArrival: null,
            flightDeparture: null,
            pickupTime: null,
            dropoffTime: null,
            pickupLocation: "N/A",
            dropoffLocation: "N/A",
            isBookingValidated: false,
            newPackageItemLoaded: false,
            tourCategoryList: [],
            hotelAccommodationCount: 0,
            transportationBreakdown: [],
            entranceFeesBreakdown: [],
            customBreakdown: [
                {
                    title: "Cebu Partner",
                    entrance : {
                        entrancesList: [],
                        subtotal:0,
                    },
                    transportation: {
                        transportationList: [],
                        subtotal:0,
                    },
                    finalExpense: 0
                }
            ],
            transactionReportList: [],
            tourCategory: TOUR_CATEGORY,
            flightArrivalRate: 0,
            flightDepartureRate: 0,
            isViewFlightDetails: true
        }
    },
    components: {

    }
});

function displayAmount(amount){
    return amount.toLocaleString("en-US");
}

function validateBookingDetails(){
    let isValid = true;
    $('.required').each(function(index,data) {
        var element = $(this);
        var value = element.val();

        element.keydown(function(){
             if (element.hasClass("is-invalid")) {
                 element.removeClass("is-invalid");
             }
        });

        if(value == null || value == "" || value == "0000-00-00 00:00:00"){
            element.addClass("is-invalid");
            var scroll = element.offset().top - 180;
            console.log( scroll);
            window.scrollTo({ top: scroll, behavior: 'smooth'});
            isValid = false;
            return false;
        }
    });

    return isValid;
}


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

function getGuestCount() {
    var App = app._instance;
    return App.ctx.getGuestCount();
}

async function copyItineraryToClipboard2() {
    let html = document.getElementById("itinerary-summary");

    
    const clipboardItem = new window.ClipboardItem({
        "text/plain": new Blob(
            [html.innerText], { type: "text/plain" }
        ),
        "text/html": new Blob(
            [html.outerHTML], { type: "text/html" }
        ),
    });

    navigator.clipboard.write([clipboardItem]);
    await navigator.clipboard.write([clipboardItem]);
  }

function copyItineraryToClipboard() {
    let html = document.getElementById("itinerary-summary");
    const clipboardItem = new ClipboardItem({
        "text/plain": new Blob(
            [html.innerText], { type: "text/plain" }
        ),
        "text/html": new Blob(
            [html.outerHTML], { type: "text/html" }
        ),
    });
}

function setPickupTime(value){
     $("#pickupTime").val(moment(value, "HH:mm:ss").format('hh:mm A'));
}

function setDropoffTime(value){
     $("#dropoffTime").val(moment(value, "HH:mm:ss").format('hh:mm A'));
}


function getPickupTime(){
    return $("#pickupTime").val();
}

function getDropoffTime(){
    return $("#dropoffTime").val();
}

function setTourStartDate(value) {
    setTimeout(() => {
       if (!moment(value).isBefore('January 1, 2000')) {
            $("#tourStartDate").val(moment(value).format('MMMM D, YYYY'));
        }else{
            $("#tourStartDate").val("");
        }
    }, 300);
}

function setTourEndDate(value) {
     setTimeout(() => {
       if (!moment(value).isBefore('January 1, 2000')) {
            $("#tourEndDate").val(moment(value).format('MMMM D, YYYY'));
        }else{
            $("#tourEndDate").val("");
        }
    }, 300);
}

function setFlightArrivalDateTime(value) {
    $("#flightArrivalDateTime").val(moment(value).format('DD/MM/YYYY hh:mm A'));
}

function setFlightDepartureDateTime(value) {
    $("#flightDepartureDateTime").val(moment(value).format('DD/MM/YYYY hh:mm A'));
}

function getFlightArrivalDateTime(){
    let value = $("#flightArrivalDateTime").val();
    return moment(value).format('YYYY-MM-DD HH:mm:ss');
}

function getFlightDepartureDateTime(){
    let value =  $("#flightDepartureDateTime").val();
    return moment(value).format('YYYY-MM-DD HH:mm:ss');
}

function getTourStartDate() {
    return $("#tourStartDate").val();
}

function getTourEndDate() {
    return $("#tourEndDate").val();
}

function openHotelPickerDialog() {
    $('#hotelPickerDialog').modal('show');
}

function closeHotelPickerDialog() {
    $('#hotelPickerDialog').modal('hide');
}

function openAdvanceGenrateRatesDialog() {
    $('#advanceGenrateRatesDialog').modal('show');
}

function closeAdvanceGenrateRatesDialog() {
    $('#advanceGenrateRatesDialog').modal('hide');
}

function openGuestCountDialog(currentAction) {
    var App = app._instance;
    App.data.currentAction = currentAction;
    $('#guestCountDialog').modal('show');
}

function openSaveChangesDialog() {
    $('#saveChangesDialog').modal('show');
}

function closeSaveChangesDialog() {
    $('#saveChangesDialog').modal('hide');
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

function setDuplicateStartDate(value) {
    $("#duplicateStartDate").val(moment(value).format('MMMM D, YYYY'));
}

function setDuplicateEndDate(value) {
    $("#duplicateEndDate").val(moment(value).format('MMMM D, YYYY'));
}

function getDuplicateStartDate() {
    return $("#duplicateStartDate").val();
}

function getDuplicateEndDate() {
    return $("#duplicateEndDate").val();
}

function closeDuplicateQuotatationDialog() {
    $('#duplicateQuotatationDialog').modal('hide');
}

function openDuplicateQuotatationDialog() {
    $('#duplicateQuotatationDialog').modal('show');

    $('#duplicateTourStartDate').datetimepicker({
        format: 'MMMM D, YYYY'
    });

    $('#duplicateTourEndDate').datetimepicker({
        format: 'MMMM D, YYYY'
    });

}

function setTourCategoryId(value) {
    $('selectTourCategory').val(value);
}

function initializeDatePickers() {
    $(document).ready(function() {
        var App = app._instance;

        /*$('#selectTourCategory').select2();

        $(".select2-container").css("display", "block");

        $("#selectTourCategory").on("select2:select", function(e) {
            var select_val = $(e.currentTarget).find(':selected').val();
            App.data.itineraryCategoryId = select_val;
            console.log(App.data.itineraryCategoryId);
        });
*/
        $('#tourStartDate').datetimepicker({
            format: 'MMMM D, YYYY'
        });

        $('#tourEndDate').datetimepicker({
            format: 'MMMM D, YYYY'
        });


        $('#flightArrivalDateTime').datetimepicker({
            format: 'MMMM D, YYYY HH:mm A'
        });

        $('#flightDepartureDateTime').datetimepicker({
            format: 'MMMM D, YYYY HH:mm A'
        });


        $('#pickupTime').datetimepicker({
            format: 'hh:mm A',
            useCurrent: false
        });

        $('#dropoffTime').datetimepicker({
            format: 'hh:mm A',
            useCurrent: false
            
        });

        $('#tourStartDate').on("input", function() { // or use "change" if you need
            // DO SOMETHING
            let value = $(this).val();

            if (getTourEndDate() == "" || getTourEndDate() == null) {
                $('#tourEndDate').val(value);
            } else {
                if (moment(getTourEndDate()).isBefore(getTourStartDate())) {
                    $('#tourEndDate').val(value);
                }
            }

        });

    });
}


function initPackageRate() {
    clearInterval(Timer);
    Timer = setInterval(doGeneratePackageRate, 2000);
}

async function doGeneratePackageRate() {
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
    clearInterval(Timer);
    App.ctx.generateTourInclusion();;
    App.ctx.generatePackageRate();

}


function initPackageItems(){

    console.log("package items loading..");

    $("#package-items-body").on("click keyup",function(e){
        var packageRateAmount = 0; 
        if(e.type == "keyup"){

            var parentRow = e.target.parentElement.parentElement;
            var row = parentRow.id;
            var rate = parentRow.getElementsByClassName("rate")[0];
            var quantity = parentRow.getElementsByClassName("quantity")[0];
            var subtotal = parentRow.getElementsByClassName("subtotal")[0];
            let subtotalAmount = parseFloat(quantity.value) * parseFloat(rate.value);
            app._instance.data.packageItemList.particulars[row].subtotal = subtotalAmount;
        }

        $('#package-items-body').children('tr.package-item').each(function () {

            let subTotalAmount = $(this).find(".subtotal").val();
            if(!isNaN(subTotalAmount)){
                packageRateAmount = packageRateAmount +  parseFloat(subTotalAmount);
                packageRateAmount = Number(packageRateAmount.toFixed(2));
                app._instance.data.packageRateTotalAmount = packageRateAmount;
                app._instance.data.packageItemList.packageRateTotalAmount = packageRateAmount;
            }
           
        });
        
        setupStatementOfAccountBalance();
         
    });


    $("#reports-items-body").on("click keyup",function(e){
        var packageIncome = 0; 
        // if(e.type == "keyup"){

        //     var parentRow = e.target.parentElement.parentElement;
        //     var row = parentRow.id;
        //     var rate = parentRow.getElementsByClassName("rate")[0];
        //     var quantity = parentRow.getElementsByClassName("quantity")[0];
        //     var subtotal = parentRow.getElementsByClassName("subtotal")[0];
        //     let subtotalAmount = parseFloat(quantity.value) * parseFloat(rate.value);
        //     app._instance.data.packageItemList.particulars[row].subtotal = subtotalAmount;
        // }

        $('#reports-items-body').children('tr.report-item').each(function () {

            let amount = $(this).find(".amount").val();
            if(!isNaN(amount)){
                packageIncome = packageIncome +  parseFloat(amount);
                app._instance.data.packageIncome = packageIncome;
            }
           
        });
        
        setupStatementOfAccountBalance();
         
    });
}

function setupStatementOfAccountBalance(){
    var App = app._instance;
    var packageRateAmount = App.data.packageRateTotalAmount;
    let balances = App.data.termsOfPaymentList;

    let reservation = parseFloat(balances[0].amount.replace(/,/g, ''));

    switch(balances.length){
        case 1:
            App.data.termsOfPaymentList[0].amount = displayAmount(balances[0].amount.replace(/,/g, ''));
            break;
        case 2:
            let partial_payment = balances[1].status == "Pending" && (balances[1].amount == 0 || balances[1].amount == "0") ? (packageRateAmount/2) : parseFloat(balances[1].amount.replace(/,/g, ''));

            App.data.termsOfPaymentList[0].amount = displayAmount(reservation);
            App.data.termsOfPaymentList[1].amount = displayAmount(full_payment_2);
            break;
        case 3:

            let full_payment = balances[2].status == "Pending" && (balances[2].amount == 0 || balances[2].amount == "0") ? (packageRateAmount - partial_payment - reservation) : parseFloat(balances[2].amount.replace(/,/g, ''));
            let full_payment_2 = balances[2].status == "Pending" && (balances[2].amount == 0 || balances[2].amount == "0") ?  (packageRateAmount-reservation) : parseFloat(balances[2].amount.replace(/,/g, ''));

            App.data.termsOfPaymentList[0].amount = displayAmount(reservation);
            App.data.termsOfPaymentList[1].amount = displayAmount(partial_payment);
            App.data.termsOfPaymentList[2].amount = displayAmount(full_payment);
            break;
        case 4:
            App.data.termsOfPaymentList[0].amount = displayAmount(balances[0].amount);
            App.data.termsOfPaymentList[1].amount = displayAmount(balances[1].amount);
            App.data.termsOfPaymentList[2].amount = displayAmount(balances[2].amount);
            App.data.termsOfPaymentList[3].amount = displayAmount(balances[3].amount);
            break;

    }
}