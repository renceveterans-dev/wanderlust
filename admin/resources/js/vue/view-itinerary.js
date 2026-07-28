const { createApp } = Vue

var app = createApp({
    created() {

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
            itineraryModule.getQuotation();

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
            console.log(this.itineraryList);
            initPackageRate();
        },
        onSelectItinerary(data) {
            this.selectedItinerary = data;
        },
        convertStringToJson(value) {
            return JSON.parse(value.replace("\\", ""));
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
                            console.log("Push activity");
                            console.log(item);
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
            this.selectedItineraryId = null;
            this.newSelectedItineraryId = null;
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
        onSelectLocationGroup(event) {
            let location = event.target.value;
            let checked = event.target.checked;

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
                            breakdown.transportationList.push(item);
                            breakdown.transportation = breakdown.transportation + parseFloat(transportationWiseRate[0].rate);

                            itinerary.transportationBudget = breakdown.transportation;
                        } else {
                            let item = {}
                            item.title = transportation.title;
                            item.rate = transportation.rate;
                            item.rate_per_hour = transportation.rate_per_hour;
                            item.vehicle_type = transportation.vehicle_type;
                            breakdown.transportationList.push(item);
                            breakdown.transportation = breakdown.transportation + parseFloat(transportation.rate);

                            itinerary.transportationBudget = breakdown.transportation;
                        }
                    }catch(e){
                        console.log("E:"+e);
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

                let x = 0;
                itinerary.activityList.forEach((activity) => {

                    if(activity != null){

                        if(activity.label == "activity"){
                            let item = {}
                            item.title = activity.title;
                            item.rate = activity.entranceFee_local;
                            item.parking = activity.parkingFee;
                            item.others = activity.environmentalFee;
                            item.code = activity.code;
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
                    }else {
                        itinerary.activityList.splice(x, 1);
                    }

                    x++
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
            //console.log("breakdown Generated");
            //console.log(this.itineraryBreakdown);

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
                        if (guestCount <= 12) {
                            let transportationWiseRate = this.autoTransportationRateDetection(transportation, guestCount);

                            let item = {}
                            item.title = transportationWiseRate[0].title;
                            item.rate = transportationWiseRate[0].rate;
                            item.rate_per_hour = transportationWiseRate[0].rate_per_hour;
                            item.vehicle_type = transportationWiseRate[0].vehicle_type;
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
                            breakdown.transportationList.push(item);
                            breakdown.transportation = breakdown.transportation + parseFloat(transportation.rate);

                            itinerary.transportationBudget = breakdown.transportation;
                            console.log(itinerary.transportationBudget +"|"+item.vehicle_type );
                        }
                    });

                    //console.log(itinerary.transportationBudget)

                    itinerary.activityList.forEach((activity) => {

                        if(activity.label == "activity"){

                            let item = {}
                            item.title = activity.title;
                            item.rate = activity.entranceFee_local;
                            item.parking = activity.parkingFee;
                            item.others = activity.environmentalFee;
                            item.code = activity.code;
                            breakdown.entranceFeeList.push(item);

                            if (activity.title == "10,000 Roses Cafe and Restaurant") {
                                breakdown.tollFee += 180;
                                breakdown.transportation += 700;
                            }

                            breakdown.entranceFee += (parseFloat(activity.entranceFee_local) + parseFloat(activity.environmentalFee)) * guestCount;
                            breakdown.parking += parseFloat(activity.parkingFee);

                            itinerary.activityBudget = breakdown.entranceFee;

                            this.checkSpecialTour(activity);
                        };

                    });


                    itinerary.guideFeeList.forEach((guide) => {
                        itinerary.guideFeeBudget = breakdown.guideFee + parseFloat(guide.guideFee);
                        breakdown.guideFee = itinerary.guideFeeBudget;
                    });

                    itinerary.driverFeeList.forEach((driver) => {
                        itinerary.driverFeeBudget = breakdown.driverFee + parseFloat(driver.driverFee);
                        breakdown.driverFee = itinerary.driverFeeBudget
                    });

                    //console.log("Hotel Rate:"+itinerary.hotelRate);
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
                //console.log(advanceRate);
            }

            closeAdvanceGenrateRatesDialog();

        },
        async saveAsPackage() {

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
            save.tourCategoryId = this.itineraryCategoryId;
            save.tourTypeId = this.itineraryTourTypeId;
            save.itineraryAdvanceRateList = this.itineraryAdvanceRateList;

            console.log("saving package . . . .");
            console.log(save);

            try {
                const response = await apiAgent.post('api_save_package.php', save);
                console.log(response);
                showToastPosition('top-right');
                setTimeout(() => this.viewPackage(response.data.data[0]), 3000);
            } catch (e) {
                console.error("Error saving package:", e);
            }
        },
        async saveQuotation() {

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
            save.tourCategoryId = this.itineraryCategoryId;
            save.noteItemList = this.noteItemList;
            save.itineraryList = this.itineraryList;
            save.itineraryAdvanceRateList = this.itineraryAdvanceRateList;
            save.packageNetRate = this.packageNetRate;
            save.packagePerPersonRate = this.packagePerPersonRate;

            console.log("saving quotation . . . .");
            console.log(save);

            try {
                const response = await apiAgent.post('api_save_quotation.php', save);
                console.log(response);
                showToastPosition('top-right');
            } catch (e) {
                console.error("Error saving quotation:", e);
            }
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
                        //console.log("activity : "+activity.title+"|"+activity.attractionId)
                        if(activity != null){
                            if(activity.attractionId){
                                if (inclusion.attractionId == activity.attractionId) {
                                    if(!temp.includes(inclusion.title)){
                                        temp.push(inclusion.title);
                                        this.itineraryInclusion.push(inclusion);
                                    }
                                }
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
        copyItineraryToClipboard() {
            //copyItineraryToClipboard();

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
            document.title = this.itineraryTitle + ' | View Quotation';
            update.endDate = getTourEndDate();
            update.startDate = getTourStartDate();
            update.guestCount = this.getGuestCount();
            update.adult = this.itineraryGuestCount.adult;
            update.child = this.itineraryGuestCount.child;
            update.infant = this.itineraryGuestCount.infant;
            update.itineraryList = this.itineraryList;
            update.itineraryAdvanceRateList =  this.itineraryAdvanceRateList;
            update.packageNetRate = this.packageNetRate;
            update.packagePerPersonRate = this.packagePerPersonRate;
            update.tourCategoryId = this.itineraryCategoryId;
            console.log(update);

            try {
                const response = await apiAgent.post('api_update_quotation.php', update);
                console.log("Quotation updated.");
                showToastPosition('top-right');
            } catch (e) {
                console.error("Error updating quotation:", e);
            }
        },
        openDuplicateQuotatationDialog() {
            openDuplicateQuotatationDialog();

            this.duplicateTitle = this.itineraryTitle+'- Copy';
            this.duplicateStartDate =  getTourStartDate();
            this.duplicateEndDate =  getTourEndDate();

            this.duplicateGuestCount.adult = this.itineraryGuestCount.adult;
            this.duplicateGuestCount.child = this.itineraryGuestCount.child;
            this.duplicateGuestCount.infant = this.itineraryGuestCount.infant;

            setTimeout( ()=>{
                setDuplicateStartDate(this.duplicateStartDate);
                setDuplicateEndDate(this.duplicateEndDate);

            }, 300);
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
                const response = await apiAgent.post('api_save_quotation.php', save);
                console.log("Quotation successfully duplicated.");
                closeDuplicateQuotatationDialog();
                showToastPosition('top-right');
                setTimeout(() => this.viewItinerary(response.data.data[0]), 3000);
            } catch (e) {
                console.error("Error copying quotation:", e);
            }
        },
        async proceedBook() {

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
            book.tourCategoryId = this.itineraryCategoryId;
            book.packageItemList = this.packageItemList;
            book.packageRate = this.packageNetRate;
            book.packagePerPersonRate = this.packagePerPersonRate;
            book.guestCount = this.getGuestCount();
            book.adult = this.itineraryGuestCount.adult;
            book.child = this.itineraryGuestCount.child;
            book.infant = this.itineraryGuestCount.infant;
            book.itineraryAdvanceRateList =  this.itineraryAdvanceRateList;
            book.termsOfPaymentList = JSON.stringify(TERMS_OF_PAYMENT_LIST);
            book.itineraryCount = this.itineraryList.length;
            book.guestName = "";
            book.guestEmail = "";
            book.guestPhone = "";
            book.tourCategoryId = this.itineraryCategoryId;
            book.status = "Active";

            console.log(book);

            try {
                const response = await apiAgent.post('api_save_booking.php', book);
                let result = response.data.data[0];
                console.log(result);
            
                if(result != undefined){
                    showAlertToast(ALERT_SUCCESS, 'top-right', 'Booking success!', 'Your Booking is successfully booked!');
                    setTimeout(() => this.viewBooking(response.data.data[0]), 3000);
                } else {
                    showAlertToast(ALERT_DANGER, 'top-right', 'Booking Failed', 'Booking is already exists!');
                }
            } catch (e) {
                console.error("Error proceeding with booking:", e);
            }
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
        displayDate(date) {
            return moment(date).format('MMMM DD, YYYY');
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
        viewPackage(item) {
            let params = ['id=' + item.id, 'title=' + item.title].join('&');
            let base = window.location.origin;
            let pathname = window.location.pathname.replace("view-itinerary", "view-package");
            console.log(base + pathname + '?' + params);
            window.open(base + pathname + '?' + params);
        },
        viewItinerary(item) {
            let params = ['id=' + item.id, 'title=' + item.title].join('&');
            let base = window.location.origin;
            let pathname = window.location.pathname.replace("view-itinerary", "view-itinerary");
            console.log(base + pathname + '?' + params);
            window.open(base + pathname + '?' + params);
        },
        viewBooking(item) {
            let params = ['id=' + item.id, 'title=' + item.title].join('&');
            let base = window.location.origin;
            let pathname = window.location.pathname.replace("view-itinerary", "view-booking");
            console.log(base + pathname + '?' + params);
            window.open(base + pathname + '?' + params);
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
            this.updateQuotation();
        },
        openSaveChangesDialog(){
            openSaveChangesDialog();
        }
    },
    watch: {
        itineraryEditingEnable: function(newVal, oldval){
            console.log("Itinerary view change.");
            if(newVal){               
                itineraryModule.getQuotationItineraryList();
            }
        }
    },
    data() {
        return {
            tourId: null,
            page: "View Quotation",
            pageTitle: "View Quotation",
            itineraryData: {},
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
            itineraryCategoryId: 4,
            duplicateTitle: "",
            duplicateStartDate: null,
            duplicateEndDate: null,
            duplicateGuestCount: 0,
            packageItemList : {
                particulars : [],
                packageRateTotalAmount: 0
            },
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
            noteItemList: [],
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
            isEditId: null,
            maxAdultCount: MAX_GUEST_COUNT,
            maxChildCount: MAX_GUEST_COUNT,
            maxInfantCount: MAX_GUEST_COUNT,
            editTourTitleId: null,
            activeSpecialTour: [],
            activeSpecialTourList: [],
            specialTourList: [],
            currentAction: null,
            tourCategoryList: [],
            itineraryEditingEnable: true,
            hotelAccommodationCount: 0,
            selectedItineraryId: null,
            newSelectedItineraryId: null,
            tourCategory: TOUR_CATEGORY,
            flightArrivalRate: 0,
            flightDepartureRate: 0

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

    navigator.clipboard.write([clipboardItem]);
}

function setTourStartDate(value) {
    if (!moment(new Date(value)).isBefore('January 1, 2000')) {
        $("#tourStartDate").val(moment(value).format('MMMM D, YYYY'));
    }else{
        $("#tourStartDate").val("");
    }
}

function setTourEndDate(value) {
    if (!moment(new Date(value)).isBefore('January 1, 2000')) {
        $("#tourEndDate").val(moment(value).format('MMMM D, YYYY'));
    }else{
        $("#tourEndDate").val("");
    }
}

function getTourStartDate() {
    return $("#tourStartDate").val();
}

function getTourEndDate() {
    return $("#tourEndDate").val();
}


function openSaveChangesDialog() {
    $('#saveChangesDialog').modal('show');
}

function closeSaveChangesDialog() {
    $('#saveChangesDialog').modal('hide');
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
    $("#duplicateStartDate").val(moment(new Date(value)).format('MMMM D, YYYY'));
    console.log("Duplicaed Start date set.");
}

function setDuplicateEndDate(value) {
    $("#duplicateEndDate").val(moment(new Date(value)).format('MMMM D, YYYY'));
    console.log("Duplicaed End date set.");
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

    $('#duplicateStartDate').datetimepicker({
        format: 'MMMM D, YYYY'
    });

    $('#duplicateEndDate').datetimepicker({
        format: 'MMMM D, YYYY'
    });

     $('#duplicateTourStartDate').on("input", function() { // or use "change" if you need
        // DO SOMETHING
        let value = $(this).val();

        if (getDuplicateStartDate() == "" || getDuplicateEndDate() == null) {
            $('#duplicateTourEndDate').val(value);
        } else {
            if (moment(getDuplicateEndDate()).isBefore(getDuplicateStartDate())) {
                $('#duplicateTourEndDate').val(value);
            }
        }

    });
}

function setTourCategoryId(value) {
    $('#selectTourCategory').val(value);
}

function initializeDatePickers() {
    $(document).ready(function() {
        var App = app._instance;

        $('#tourStartDate').datetimepicker({
            format: 'MMMM D, YYYY'
        });

        $('#tourEndDate').datetimepicker({
            format: 'MMMM D, YYYY'
        });

        $('#tourStartDate').on("input", function() { // or use "change" if you need
            // DO SOMETHING
            let value = $(this).val();
            this.itineraryStartDate = value;
            setTourStartDate(this.itineraryStartDate);

            if (getTourEndDate() == "" || getTourEndDate() == null) {
                this.itineraryEndDate =  this.itineraryStartDate;
                setTourEndDate(this.itineraryEndDate);
            } else {
                if (moment(getTourEndDate()).isBefore(getTourStartDate())) {
                    this.itineraryEndDate =  this.itineraryStartDate;
                     setTourEndDate(this.itineraryEndDate);
                }
            }

        });

        $('#tourEndDate').on("input", function() { // or use "change" if you need
            let value = $(this).val();
            this.itineraryEndDate = value;
            //console.log(this.itineraryEndDate);
            //setTourEndDate(this.itineraryEndtDate);
        });

        $('#duplicateStartDate').on("input", function() { // or use "change" if you need
            let value = $(this).val();
            this.duplicateStartDate = value;
            setDuplicateStartDate(this.duplicateStartDate);

            if (getDuplicateEndDate() == "" || getDuplicateEndDate() == null) {
                this.duplicateEndDate = value;
                setDuplicateEndDate(this.duplicateEndDate);
            } else {
                if (moment(new Date(getDuplicateEndDate())).isBefore(getDuplicateEndDate())) {
                    this.duplicateEndDate = value;
                    setDuplicateEndDate(this.duplicateEndDate);
                }
            }

        });

        $('#duplicateEndDate').on("input", function() { // or use "change" if you need
            let value = $(this).val();
            this.duplicateEndDate = value;
            //setDuplicateEndDate(this.duplicateEndDate);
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
    App.ctx.generateTourInclusion();
    App.ctx.generatePackageRate();

}

function openSwitchItineraryDialog() {
    var App = app._instance;
    var itineraryBuilder = App.ctx.$refs.itineraryBuilder;
    App.data.selectedItineraryId = itineraryBuilder.selectedItineraryId;

    let selectedItinerary = App.data.itineraryList[App.data.selectedItineraryId];
    let selectedItineraryStr = '<b>'+selectedItinerary.day+': '+selectedItinerary.tour + '</b>';
    $('#switchItineraryDialog').modal('show');
    $('#selectedItineraryForSwitch').html(selectedItineraryStr);
}

function closeSwitchItineraryDialog() {
    $('#switchItineraryDialog').modal('hide');
}