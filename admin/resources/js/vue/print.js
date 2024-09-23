const { createApp } = Vue

var app = createApp({
    created() {

    },
    mounted() {
        this.initiliaze();
    },
    methods: {
        initiliaze() {
            const urlParams = new URLSearchParams(window.location.search);

            this.id = urlParams.get('id');
            this.title = urlParams.get('title');
            this.itineraryCategoryId = urlParams.get('itineraryCategoryId');

            this.getAllPlaceAttractions();
            this.getTourCategoryList();
            this.getAllPlaceLocation();
            this.getAllTransportationServices();
            this.getAllHotelClass();
            this.getDatePickersInitialized();
            this.getAllTourInclusions();
            this.initPackageItem();
            this.getBooking();
            this.getAllTourInclusions();
            


        },
        async getBooking() {



            let temp = {};
            temp.id = this.id;
            let data = JSON.stringify(temp);
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_get_booking.php', {
                method: 'POST',
                mode: 'no-cors',
                data: data
            }).then((response) => {
                console.log("retrieving data from quotation. ...");


                let itinerary = response.data.data;
                console.log(itinerary);
                this.itineraryTitle = itinerary.title;
                this.itineraryDescription = itinerary.description;
                this.itineraryStartDate = itinerary.startDate;
                this.itineraryEndDate = itinerary.endDate;
                this.itineraryGuestName = itinerary.guestName;
                this.itineraryGuestCount.adult = itinerary.adult;
                this.itineraryGuestCount.child = itinerary.child;
                this.itineraryGuestCount.infant = itinerary.infant;
                this.itineraryEmail = itinerary.guestEmail;
                this.itineraryPhone = itinerary.guestPhone;
                this.flightArrival = itinerary.flightArrival;
                this.flightDeparture = itinerary.flightDeparture;
                this.pickupTime = itinerary.pickupTime;
                this.dropoffTime = itinerary.dropoffTime;
                this.pickupLocation = itinerary.pickupLocation;
                this.dropoffLocation = itinerary.dropOffLocation;
                this.packageNetRate = itinerary.packageRate;
                this.packagePerPersonRate = itinerary.packagePerPersonRate;
                this.itineraryList = this.convertStringToJson(itinerary.itineraryList);
                this.itineraryInclusion = this.convertStringToJson(itinerary.itineraryInclusion);
                this.itineraryAdvanceRateList = this.convertStringToJson(itinerary.itineraryAdvanceRateList);
                this.termsOfPaymentList = this.convertStringToJson(itinerary.termsOfPaymentList);

                this.itineraryCount = this.itineraryList.length;

                this.packageItemList = this.convertStringToJson(itinerary.packageItemList);
                this.packageRateTotalAmount = this.packageItemList.packageRateTotalAmount;

                setTourStartDate(itinerary.startDate);
                console.log(itinerary.startDate);
                setTourEndDate(itinerary.endDate);
                console.log(itinerary.endDate);
                setPickupTime(itinerary.pickupTime);
                console.log(itinerary.pickupTime);
                setDropoffTime(itinerary.dropoffTime);
                console.log(itinerary.dropoffTime);
                setFlightDepartureDateTime(itinerary.flightDeparture);
                setFlightArrivalDateTime(itinerary.flightArrival);
                setupStatementOfAccountBalance(this.packageRateTotalAmount);


                //this.generatePackageRate();
                //this.generateTourInclusion();

                setTimeout(function () {
                    window.print();
                    var ival = setInterval(function() {
                        window.close();
                        clearInterval(ival);
                    }, 200);
                }, 2000);

            }).catch((e) => {
                console.log(e);
            });
        },
        async getTourCategoryList() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_tour_category.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                this.tourCategoryList = response.data.data;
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
                //this.generateTourInclusion();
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
                console.log(this.transportationServiceList);

            }).catch((e) => {
                console.log(e);
            });
        },
        getGuestCount() {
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
                    }

                });

            return filteredTransportationServiceList;

        },
        filteredByTourCategory(transportationList) {
            let filteredByTourCategoryList = transportationList.filter(item => {
                if (this.itineraryCategoryId == 3) {
                    return item.tourCategoryId == "1" || item.tourCategoryId == "2";
                } else {
                    return item.tourCategoryId == this.itineraryCategoryId + "";
                }
            });
            return filteredByTourCategoryList;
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
            let itineraryId = this.itineraryCount++;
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
            itinerary.hotelClass = "";
            itinerary.hotelBudget = 0;
            itinerary.hotelRate = 0;
            itinerary.hotelList = [];
            itinerary.locations = [];
            itinerary.activityBudget = 0;
            itinerary.activityList = [];
            itinerary.otherBudget = 0;
            itinerary.otherList = [];

            this.itineraryList.push(itinerary);
        },
        isTourTitleEditing(itinerary) {

            return "title" + itinerary.id == this.isEditId && this.isEdit;

            /* if(itinerary.id == this.editTourTitleId &&  itinerary.isEdit){
                 return true;
             }else{
                 return false;
             }*/

        },
        editTourTitle(event, itinerary, index) {
            var button = event.target;
            var icon = button;


            if (!this.isEdit) {
                this.isEditId = "title" + itinerary.id;
                itinerary.isEdit = true;
                this.isEdit = true;
                icon.className = "ik ik-check f-16 text-success";
            } else {
                this.isEditId = null;
                this.isEdit = false;
                itinerary.isEdit = false;
                icon.className = "ik ik-edit f-16 text-primary";
            }

        },
        saveGuestCount() {
            if (this.getGuestCount() > 0) {
                closeGuestCountDialog();
                openPlaceAttractionPickerDialog();
            }
        },
        onGuestCountChange(event) {
            console.log(event.target.value);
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
        confirmedHotel() {

            this.itineraryList.forEach((itinerary) => {
                //console.log(this.selectedItinerary.day);
                if (itinerary.day == this.selectedItinerary.day) {
                    itinerary.hotelClass = this.selectedHotelClass;
                    itinerary.hotelRate = parseFloat(this.selectedHotelClass.rate);
                    itinerary.hotelBudget = this.itineraryHotelBudget;
                    try {
                        let hotelArr = this.selectedHotelClass.hotelListStr.split(",");
                        for (var i = 0; i < hotelArr.length; i++) {
                            console.log(hotelArr[i]);
                            let hotelObj = {};
                            hotelObj.title = hotelArr[i];
                            hotelObj.rate = this.selectedHotelClass.rate;
                            hotelObj.isEdit = false;
                            hotelObj.label = "Hotel";

                            itinerary.hotelList.push(hotelObj);
                        }


                        console.log(itinerary.hotelList);
                    } catch (e) {
                        console.log(this.selectedHotelClass);
                    }
                }

            });
            closeHotelPickerDialog();
            this.resetSelection();
        },
        openHotelPickerDialog() {
            openHotelPickerDialog();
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
            this.itineraryHotelBudget = this.getGuestCount() * parseFloat(hotelClass.rate);

        },
        removeHotel(item, index) {
            this.itineraryList.forEach((itinerary) => {
                if (itinerary.day == item.day) {
                    itinerary.hotelList.splice(index, 1);

                    if (itinerary.hotelList.length == 0) {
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
        addOtherItem(itinerary) {

        },
        isEditingOthers(others) {

        },
        editOthers(event, hotel, index) {

        },
        removeOthers(itinerary, index) {

        },
        getOthersBudget(itinerary) {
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
            console.log("auto Transportation Rate Detection");
            console.log(this.transportationServiceList);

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

                itinerary.transportationList.forEach((transportation) => {
                    if (this.getGuestCount() <= 12) {
                        let transportationWiseRate = this.autoTransportationRateDetection(transportation.title, this.getGuestCount());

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
                });

                itinerary.activityList.forEach((activity) => {

                    let item = {}
                    item.title = activity.title;
                    item.rate = activity.entranceFee_local;
                    item.parking = activity.parkingFee;
                    item.others = activity.environmentalFee;
                    breakdown.entranceFeeList.push(item);

                    if (activity.title == "10,000 Roses Cafe and Restaurant") {
                        breakdown.tollFee += 180;
                        breakdown.transportation += 700;
                    }

                    breakdown.entranceFee += (parseFloat(activity.entranceFee_local) + parseFloat(activity.environmentalFee)) * this.getGuestCount();
                    breakdown.parking += parseFloat(activity.parkingFee);

                    itinerary.activityBudget = breakdown.entranceFee
                });

                breakdown.hotel += (this.getGuestCount() * parseFloat(itinerary.hotelRate));
                breakdown.guideFee = breakdown.guideFee + guideFeeRate;
                breakdown.driverFee = breakdown.driverFee + driverFeeRate;
                breakdown.agencyFee = breakdown.agencyFee + agencyFee;
                breakdown.total = breakdown.hotel + breakdown.transportation + breakdown.entranceFee + breakdown.tollFee + breakdown.parking + breakdown.guideFee + breakdown.driverFee + breakdown.agencyFee + breakdown.others;

                this.itineraryBreakdown.breakdownList.push(breakdown);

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


            this.itineraryBreakdown.packageNetRate = Math.round(this.itineraryBreakdown.total);
            this.itineraryBreakdown.packagePerPersonRate = Math.round(this.itineraryBreakdown.packageNetRate / this.getGuestCount());

            this.packageNetRate = this.itineraryBreakdown.packageNetRate;
            this.packagePerPersonRate = this.itineraryBreakdown.packagePerPersonRate;
            //this.generateTourInclusion();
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

                    itinerary.transportationList.forEach((transportation) => {
                        if (guestCount <= 12) {
                            let transportationWiseRate = this.autoTransportationRateDetection(transportation.title, guestCount);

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
                    });

                    itinerary.activityList.forEach((activity) => {

                        let item = {}
                        item.title = activity.title;
                        item.rate = activity.entranceFee_local;
                        item.parking = activity.parkingFee;
                        item.others = activity.environmentalFee;
                        breakdown.entranceFeeList.push(item);

                        if (activity.title == "10,000 Roses Cafe and Restaurant") {
                            breakdown.tollFee += 180;
                            breakdown.transportation += 700;
                        }

                        breakdown.entranceFee += (parseFloat(activity.entranceFee_local) + parseFloat(activity.environmentalFee)) * parseInt(guestCount);
                        breakdown.parking += parseFloat(activity.parkingFee);
                        //console.log(entranceFees);
                    });

                    breakdown.hotel += (guestCount * parseFloat(itinerary.hotelRate));
                    breakdown.guideFee = breakdown.guideFee + guideFeeRate;
                    breakdown.driverFee = breakdown.driverFee + driverFeeRate;
                    breakdown.agencyFee = breakdown.agencyFee + agencyFee;
                    breakdown.total = breakdown.hotel + breakdown.transportation + breakdown.entranceFee + breakdown.tollFee + breakdown.parking + breakdown.guideFee + breakdown.driverFee + breakdown.agencyFee + breakdown.others;

                    itineraryAdvance.breakdownList.push(breakdown);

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

            if (this.getGuestCount() == 0) {
                return alert("Please enter guest count.");
            }

            let save = {};
            save.title = this.itineraryTitle;
            save.endDate = getTourEndDate();
            save.startDate = getTourStartDate();
            save.guestCount = this.getGuestCount();
            save.pickUpLocationList = this.pickUpLocationList;
            save.dropOffLocationList = this.dropOffLocationList;
            save.itineraryAdvanceRateList = this.itineraryAdvanceRateList;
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
        async updateQuotation() {

            if (this.itineraryTitle == "") {
                return alert("Please enter title.");
            }

            if (this.getGuestCount() == 0) {
                return alert("Please enter guest count.");
            }

            let update = {};
            update.id = this.id;
            update.title = this.itineraryTitle;
            update.endDate = getTourStartDate();
            update.startDate = getTourEndDate();
            update.guestCount = this.getGuestCount();
            update.itineraryList = this.itineraryList;
            update.itineraryAdvanceRateList = this.itineraryAdvanceRateList;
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

            if (this.getGuestCount() == 0) {
                return alert("Please enter guest count.");
            }

            let save = {};
            save.id = this.id;
            save.title = this.duplicateTitle
            save.startDate = getTourStartDate();
            save.endDate = getTourEndDate();
            save.guestCount = this.duplicateGuestCount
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
        redirect(id) {
            window.location.href = "view-itinerary.html?id=" + id;
        },
        openDuplicateQuotatationDialog() {
            openDuplicateQuotatationDialog();

            this.duplicateTitle = "";
            this.duplicateStartDate = this.itineraryStartDate;
            this.duplicateEndDate = this.itineraryEndDate;
            this.duplicateGuestCount = this.getGuestCount();
        },
        closeDuplicateQuotatationDialog() {
            closeDuplicateQuotatationDialog();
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
                hotel.isEdit = false;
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
                        this.itineraryInclusion.push(inclusion);
                    }

                }

                this.itineraryList.forEach((itinerary) => {
                    itinerary.activityList.forEach((activity) => {
                        if (activity.attractionId) {
                            if (inclusion.attractionId == activity.attractionId) {
                                if (!temp.includes(inclusion.title)) {
                                    temp.push(inclusion.title);
                                    this.itineraryInclusion.push(inclusion);
                                }
                            }
                        }
                    });

                });
            });


            this.itineraryList.forEach((itinerary) => {
                if (itinerary.hotelBudget > 0) {
                    this.hotelAccommodationCount++;
                }
            });

            if (this.hotelAccommodationCount > 0) {
                let hotelInclusion = {};
                hotelInclusion.id = '2';
                hotelInclusion.title = this.hotelAccommodationCount + " Night(s) Hotel Accommodation";
                hotelInclusion.description = this.hotelAccommodationCount + " Night(s) Hotel Accommodation";
                hotelInclusion.label = '';
                hotelInclusion.isGeneral = '0';
                hotelInclusion.attractionId = '0';
                hotelInclusion.orderBy = '0;'

                if (!temp.includes(hotelInclusion.title)) {
                    temp.push(hotelInclusion.title);
                    this.itineraryInclusion.push(hotelInclusion);
                    console.log(this.itineraryInclusion);
                }
            }

        },
        getDatePickersInitialized() {
            initializeDatePickers();
        },
        getTransportationBudget(itinerary) {
            return itinerary.transportationBudget;
        },
        getActivityBudget(itinerary) {
            return itinerary.activityBudget;
        },
        getHotelBudget(itinerary) {
            return itinerary.hotelBudget;
        },
        diplayHotel(itinerary, hotel, index) {
            if (index != (itinerary.hotelList.length - 1)) {
                return hotel.title + ", ";
            } else {
                return hotel.title;
            }
        },
        displayAmount(amount) {
            return displayAmount(amount);
        },
        displayPackageRate() {
            return displayAmount(this.packageNetRate);
        },
        displayPerPersonRate() {
            return displayAmount(this.packagePerPersonRate);
        },
        displayBookingReference(number) {
            number = number.toString();

            while (number.length < 4) {
                number = "0" + number;
            }

            let str = (MD5.generate(number) + "").substring(0, 7).toUpperCase();
            return str;
        },
        copyItineraryToClipboard() {
            copyItineraryToClipboard()
        },
        updateBooking() {

            console.log("Update booking..");
            this.validateBookingDetails();
            if (this.isBookingValidated) {
                let book = {};

                book.id = this.id,
                    book.title = this.itineraryTitle;
                book.description = this.itineraryTitle;
                book.label = this.itineraryTitle;
                book.tourCategoryId = 0;
                book.tourTypeId = 0;
                //tour details
                book.flightArrival = this.flightArrival;
                book.flightDeparture = this.flightDeparture;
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
                book.itineraryAdvanceRateList = this.itineraryAdvanceRateList;
                book.guestCount = this.getGuestCount();
                book.adult = this.itineraryGuestCount.adult;
                book.child = this.itineraryGuestCount.child;
                book.infant = this.itineraryGuestCount.infant;
                book.guestName = this.itineraryTitle;
                book.guestEmail = this.itineraryEmail;
                book.guestPhone = this.itineraryPhone;
                book.termsOfPaymentList = this.termsOfPaymentList;

                book.status = "Active";


                console.log(book);

                let data = JSON.stringify(book);
                axios('https://tours.wanderlustphtravel.com/admin/rest/api_update_booking.php', {
                    method: 'POST',
                    mode: 'no-cors',
                    data: data
                }).then((response) => {

                    console.log(response);
                    showToastPosition('top-right');


                }).catch((e) => {
                    console.log(e);
                });
            }
        },
        validateBookingDetails() {
            let valid = validateBookingDetails();
            this.isBookingValidated = valid;
            console.log(valid);
        },
        addParticular() {
            let item = {};
            item.particular = "";
            item.rate = 1;
            item.quantity = 1;
            item.subtotal = 0;
            this.packageItemList.particulars.push(item);
            this.newPackageItemLoaded = false;

        },
        removeParticular(event, index) {

            this.packageItemList.particulars.splice(index, 1);
            $(event.target).click();
        },
        enableItineraryEditing() {
            if (this.itineraryEditingEnable) {
                this.itineraryEditingEnable = false;
            } else {
                this.itineraryEditingEnable = true;
            }
        },
        initPackageItem() {
            initPackageItems();
        },
        getTotalPackageAmount() {
            return this.packageRateTotalAmount;
        },
        isPaid(item) {
            if (item.status == "Paid") {
                return "paid-status"
            } else {

            }
        },
        isItineraryNextLine(activityList, index) {
            let isNextLine = false;
            if (index < activityList.length - 1) {
                let current = activityList[index];
                let next = activityList[index + 1];
                if (current.label == "activity" && next.label != "activity") {
                    isNextLine = true;
                }
            }
            return isNextLine;
        },
        printBooking() {
            window.location.href = "statement-of-account-print.html?id=" + id;
        },
        getCurrentDate() {
            return getCurrentDate();
        }
    },
    data() {
        return {
            tourId: null,
            page: "Create Itinerary",
            pageTitle: "Create Itinerary",
            itineraryTitle: "",
            itineraryDescription: "",
            itineraryStartDate: "",
            itineraryEndDate: "",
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
            itineraryBreakdown: [],
            duplicateTitle: "",
            duplicateStartDate: null,
            duplicateEndDate: null,
            duplicateGuestCount: 0,
            packageNetRate: 0,
            packagePerPersonRate: 0,
            packageRateTotalAmount: 0,
            itineraryElementList: [],
            tourCategoryList: [],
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
            itineraryCategoryId: null,
            itineraryCount: 1,
            itineraryList: [],
            transportationServiceList: [
                { title: "Pickup from the hotel accommodation" },
                { title: "Pickup from the airport" },
                { title: "Drop off to the hotel accommodation" },
                { title: "Drop off from the airport" },
                { title: "Ferry Trip" },
            ],
            isEdit: false,
            isEditId: null,
            maxAdultCount: MAX_GUEST_COUNT,
            maxChildCount: MAX_GUEST_COUNT,
            maxInfantCount: MAX_GUEST_COUNT,
            packageItemList: {
                particulars: [],
                packageRateTotalAmount: 0
            },
            termsOfPaymentList: [],
            itineraryEditingEnable: false,
            flightArrival: null,
            flightDeparture: null,
            pickupTime: null,
            dropoffTime: null,
            pickupLocation: "",
            dropoffLocation: "",
            isBookingValidated: false,
            newPackageItemLoaded: false

        }
    },
    components: {

    }
});

function displayAmount(amount) {
    return amount.toLocaleString("en-US");
}

function validateBookingDetails() {
    let isValid = true;
    $('.required').each(function(index, data) {
        var element = $(this);
        var value = element.val();

        element.keydown(function() {
            if (element.hasClass("is-invalid")) {
                element.removeClass("is-invalid");
            }
        });

        if (value == null || value == "" || value == "0000-00-00 00:00:00") {
            element.addClass("is-invalid");
            var scroll = element.offset().top - 180;
            console.log(scroll);
            window.scrollTo({ top: scroll, behavior: 'smooth' });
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

function closeDuplicateQuotatationDialog() {
    $('#duplicateQuotatationDialog').modal('hide');
}

function openDuplicateQuotatationDialog() {
    $('#duplicateQuotatationDialog').modal('show');
}


function setPickupTime(value) {
    $("#pickupTime").html(moment(value, "HH:mm:ss").format('hh:mm A'));
}

function setDropoffTime(value) {
    $("#dropoffTime").html(moment(value, "HH:mm:ss").format('hh:mm A'));
}

function setFlightDepartureDateTime(value) {
    if (!moment(value).isBefore('January 1, 2000')) {
        $("#flightDepartureDateTime").html(moment(value).format('MMMM D, YYYY HH:mm A'));
    } else {
        $("#flightDepartureDateTime").html("");
    }

}

function setFlightArrivalDateTime(value) {
    if (!moment(value).isBefore('January 1, 2000')) {
        $("#flightArrivalDateTime").html(moment(value).format('MMMM D, YYYY HH:mm A'));
    } else {
        $("#flightArrivalDateTime").html("");
    }

}


function getPickupTime() {
    return $("#pickupTime").val();
}

function getDropoffTime() {
    return $("#dropoffTime").val();
}

function getCurrentDate() {
    return moment(moment.now()).format('MMMM D, YYYY');
}

function setTourStartDate(value) {
    $("#tourStartDate").html(moment(value).format('MMMM D, YYYY'));
}

function setTourEndDate(value) {
    $("#tourEndDate").html(moment(value).format('MMMM D, YYYY'));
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

        var App = app._instance;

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
            format: 'hh:mm A'
        });

        $('#dropoffTime').datetimepicker({
            format: 'hh:mm A'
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

        $('#flightArrivalDateTime').on("input", function() { // or use "change" if you need
            // DO SOMETHING
            let value = $(this).val();

            if (getTourEndDate() == "" || getTourEndDate() == null) {
                $('#flightDepartureDateTime').val(value);
            } else {
                if (moment(getTourEndDate()).isBefore(getTourStartDate())) {
                    $('#flightDepartureDateTime').val(value);
                }
            }

        });

        window.addEventListener("beforeprint", (event) => {
            document.title = App.data.itineraryGuestName + ' - Statement of Account(SOA)';
        });

    });
}

function initPackageItems() {

    console.log("package items loading..");

    $("#package-items-body").on("click keyup", function(e) {
        var packageRateAmount = 0;
        if (e.type == "keyup") {

            var parentRow = e.target.parentElement.parentElement;
            var row = parentRow.id;
            var rate = parentRow.getElementsByClassName("rate")[0];
            var quantity = parentRow.getElementsByClassName("quantity")[0];
            var subtotal = parentRow.getElementsByClassName("subtotal")[0];
            let subtotalAmount = parseFloat(quantity.value) * parseFloat(rate.value);
            app._instance.data.packageItemList.particulars[row].subtotal = subtotalAmount;
        }

        $('#package-items-body').children('tr.package-item').each(function() {

            let subTotalAmount = $(this).find(".subtotal").val();
            if (!isNaN(subTotalAmount)) {
                packageRateAmount = packageRateAmount + parseFloat(subTotalAmount);
                app._instance.data.packageRateTotalAmount = packageRateAmount;
                app._instance.data.packageItemList.packageRateTotalAmount = packageRateAmount;
            }

        });

        setupStatementOfAccountBalance();

    });
}


function setupStatementOfAccountBalance() {
    var App = app._instance;
    var packageRateAmount = App.data.packageRateTotalAmount;
    let balances = App.data.termsOfPaymentList;

    let reservation = balances[0].status == "Pending" ? 1000 : parseFloat(balances[0].amount.replace(/,/g, ''));
    let partial_payment = balances[1].status == "Pending" && (balances[1].amount == 0 || balances[1].amount == "0") ? (packageRateAmount / 2) : parseFloat(balances[1].amount.replace(/,/g, ''));
    let full_payment = balances[2].status == "Pending" && (balances[2].amount == 0 || balances[2].amount == "0") ? (packageRateAmount - partial_payment - reservation) : parseFloat(balances[2].amount.replace(/,/g, ''));
    let full_payment_2 = balances[2].status == "Pending" && (balances[2].amount == 0 || balances[2].amount == "0") ? (packageRateAmount - reservation) : parseFloat(balances[2].amount.replace(/,/g, ''));

    switch (balances.length) {
        case 2:
            App.data.termsOfPaymentList[0].amount = displayAmount(reservation);
            App.data.termsOfPaymentList[1].amount = displayAmount(full_payment_2);
        case 3:
            App.data.termsOfPaymentList[0].amount = displayAmount(reservation);
            App.data.termsOfPaymentList[1].amount = displayAmount(partial_payment);
            App.data.termsOfPaymentList[2].amount = displayAmount(full_payment);

    }
}