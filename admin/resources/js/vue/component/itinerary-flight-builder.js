app.component('itinerary-flight-builder', {
    template: '\
    <div class="card-body" id="itinerary-list-body">\
        <div class="itinerary-box horizontal-scrollable">\
            <div v-if="itineraryList == 0" >\
                <button type="button" class="btn btn-transparent btn-link" @click="addItinerary(0)"><i class="ik ik-plus"></i>Add Flight</button>\
                <br>\
            </div>\
            <div v-else v-for="(itinerary, index) in itineraryList" id="itinerary-card" style="width: 400px;margin-left: 10px;">\
                <div class="card task-board">\
                    <div class="card-header">\
                        <div class="card-header-right" style=" padding-right:10px;">\
                            <button type="button" class="btn btn-transparent btn-link" @click="addItinerary(index)"><i class="ik ik-plus"></i>Add Flight</button>\
                            <button type="button" class="btn btn-transparent btn-link" style="padding:0;" @click="removeItinerary(index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                            <button type="button" class="btn btn-transparent btn-link" style="padding:0;" @click="openSwitchItineraryDialog(index)"><i class="ik ik-repeat"></i></button>\
                            <button type="button" class="btn btn-transparent btn-link" style="padding:0;" @click="duplicateItinerary(index)"><i class="ik ik-copy"></i></button>\
                        </div>\
                        <h3 class="display-block itinerary-subtitle "><br><br>\
                            <span class="itinerary-subtitle-left" style="width: 100% !important;"> {{ itinerary.label }}: </span>\
                        </h3>\
                    </div>\
                    <div class="card-body">\
                        <p class="d-flex justify-content-between align-items-center">\
                            <span>Origin</span>\
                            <button \
                                type="button" \
                                class="btn btn-transparent btn-link p-0"\
                                @click="switchRoute(itinerary)"\
                            >\
                                <i class="ik ik-refresh-cw"></i> Switch\
                            </button>\
                        </p>\
                        <!-- Origin Airport -->\
                        <div class="position-relative">\
                            <input\
                                type="text"\
                                class="form-control"\
                                v-model="itinerary.departureAirport"\
                                @input="searchAirports(`origin`, itinerary)"\
                                placeholder="Search origin airport">\
                            <div\
                                v-if="itinerary.originAirportList.length > 0"\
                                class="list-group position-absolute w-100"\
                                style="z-index: 9999; max-height: 250px; overflow-y: auto;"\
                            >\
                                <button\
                                    type="button"\
                                    class="list-group-item list-group-item-action"\
                                    v-for="airport in itinerary.originAirportList"\
                                    :key="airport.id" \
                                    @click="selectAirport(`origin`, airport, itinerary)"\
                                >\
                                    {{ airport.code }} - {{ airport.airport_name }} - {{ airport.city }}\
                                </button>\
                            </div>\
                        </div>\
                        <input type="hidden" v-model="originAirportId">\
                        <br>\
                        <p>Destination</p>\
                        <!-- Destination Airport -->\
                        <div class="position-relative">\
                            <input\
                                type="text"\
                                class="form-control"\
                                v-model="itinerary.arrivalAirport"\
                                @input="searchAirports(`destination`, itinerary)"\
                                placeholder="Search destination airport">\
                            <div\
                                v-if="itinerary.destinationAirportList.length > 0"\
                                class="list-group position-absolute w-100"\
                                style="z-index: 9999; max-height: 250px; overflow-y: auto;"\
                            >\
                                <button\
                                    type="button"\
                                    class="list-group-item list-group-item-action"\
                                    v-for="airport in itinerary.destinationAirportList"\
                                    :key="airport.id" \
                                    @click="selectAirport(`destination`, airport, itinerary)"\
                                >\
                                    {{ airport.code }} - {{ airport.airport_name }} - {{ airport.city }}\
                                </button>\
                            </div>\
                        </div>\
                        <input type="hidden" v-model="destinationAirportId">\
                        <br>\
                        <p>Departure Date & Time</p>\
                        <input v-model="itinerary.departureDateTime" autocomplete="off" class="form-control" type="datetime-local" :id="`flight-` + itinerary.id + `-departureDateTime`" placeholder="Enter Departure datetime">\
                        <br>\
                        <p>Arrival Date & Time</p>\
                        <input v-model="itinerary.arrivalDateTime" autocomplete="off" class="form-control" type="datetime-local" :id="`flight-` + itinerary.id + `-arrivalDateTime`" placeholder="Enter Arrival datetime">\
                        <br>\
                        <p>Airlines</p>\
                        <!-- Airline Search -->\
                        <div class="position-relative">\
                            <input\
                                type="text"\
                                class="form-control"\
                                v-model="itinerary.airline"\
                                @input="searchAirlines(itinerary)"\
                                placeholder="Search airline"\
                            >\
                            <div\
                                v-if="itinerary.airlineList.length > 0"\
                                class="list-group position-absolute w-100"\
                                style="z-index: 9999; max-height: 250px; overflow-y: auto;"\
                            >\
                                <button\
                                    type="button"\
                                    class="list-group-item list-group-item-action"\
                                    v-for="airline in itinerary.airlineList"\
                                    :key="airline.id"\
                                    @click="selectAirline(airline, itinerary)"\
                                >\
                                    {{ airline.iata }} - {{ airline.airline_name }}\
                                </button>\
                            </div>\
                        </div>\
                        <input type="hidden" v-model="selectedAirlineId"></input>\
                        <br>\
                        <p>Flight Number</p>\
                        <input\
                            type="text"\
                            class="form-control"\
                            v-model="itinerary.flightNumber"\
                            placeholder="Enter flight number">\
                        <br>\
                        <p>Class</p>\
                        <select class="form-control" v-model="itinerary.flightClass">\
                            <option value="">Select Flight Class</option>\
                            <option value="Economy">Economy Class</option>\
                            <option value="Business">Business Class</option>\
                            <option value="Premium Business">Premium Business Class</option>\
                        </select>\
                        <br>\
                        <p>Rate</p>\
                        <div class="input-group mb-2 mr-sm-2">\
                            <div class="input-group-prepend">\
                                <div class="input-group-text w-label-md">Flight Rate:</div>\
                            </div>\
                            <input v-model="itinerary.flightRate" type="number" class="form-control required" min="0" placeholder="Enter Flight Rate">\
                        </div>\
                    </div>\
                </div>\
            </div>\
        </div>\
    </div>',

    props: {
        itineraryData: {
             type: Object,
        },
        guestCount: {
            type: Number
        },
        placeholder: {
            type: String
        },
    },
    mounted: function(){
        console.log("itinerary-flight-builder mounteed.");

       
    },
    created: function(){
        console.log("itinerary-flight-builder created.");
    },

    watch: {
        itineraryData: function(newVal, oldval){
            console.log("data change.");
            console.log(newVal);
            this.itineraryList = this.convertStringToJson(newVal.itineraryList);

            this.itineraryList.forEach((itinerary, index) => {
                this.initFlightDateTimePicker(itinerary);
            });

        }
    },
        
    data: function() {
        return {
           itineraryTitle: "",
           itineraryGuestCount : null,
           itineraryList : [],
           itineraryStartDate: null,
           selectedItinerary : null,
           isEdit: false,
           isEditId: null,

            selectedItineraryId: null,
            
            originAirportSearch: '',
            destinationAirportSearch: '',

            originAirportList: [],
            destinationAirportList: [],

            originAirportId: null,
            destinationAirportId: null,

            originSearchTimer: null,
            destinationSearchTimer: null,

            airlineSearch: '',
            airlineList: [],
            selectedAirlineId: null,
            airlineSearchTimer: null
           
        }
    },
    methods: {
        initiallize(){
            console.log("initiallize itinerary builder.")

             this.airportList = app._instance.data.airportList;
        },
        getItineraryList(){
            return this.itineraryList;
        },
        onItineraryReady(event) {
            //console.log(event.sortable);
        },
        onItineraryOrderChange(event, activityList) {
          let itemIndex = event.item.id;
          let item = activityList[itemIndex];
          
          activityList.splice(event.oldIndex, 1);
          activityList.splice(event.newIndex, 0, item);
      
        },
        isTourTitleEditing(itinerary){
            return "title"+itinerary.id == this.isEditId  && this.isEdit;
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

            this.$emit('on-change-itinerary-list', this.itineraryList);
        },
        addItinerary(index) {

            this.initiallize();

            let position = index + 1;
            this.itineraryCount = this.itineraryList.length+1;
            let itineraryId = position + 1;
            let itinerary = {};
            itinerary.id = itineraryId;
            itinerary.label = "Flight " + position;

            // FLIGHT DETAILS
            itinerary.airline = "";
            itinerary.flightNumber = "";
            itinerary.departureLocation = "";
            itinerary.departureAirport = "";
            itinerary.departureDateTime = "";
            itinerary.flightClass = "";
            itinerary.departureAirportCode = "";
            itinerary.arrivalLocation = "";
            itinerary.arrivalAirport = "";   
            itinerary.arrivalDateTime = ""; 
            itinerary.arrivalAirportCode = "";
            itinerary.flightRate = 0;

            itinerary.originAirportList = [];
            itinerary.destinationAirportList = [];
            itinerary.airlineList = [];

            itinerary.day = "";
            itinerary.startDate = this.itineraryStartDate;
            itinerary.title = this.itineraryTitle;
            itinerary.guestCount = this.getGuestCount();
            itinerary.tour = "";
            itinerary.endDate = "";
            itinerary.transportationBudget = 0;
            itinerary.transportationList = [];
            itinerary.pickUpLocationList = [];
            itinerary.dropOffLocationList = [];
            itinerary.flightItemList = [];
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
            itinerary.isEdit = false;
            itinerary.driverFeeBudget = 0;
            itinerary.driverFeeList = [
                { 
                    driverFee : DRIVER_ALLOWANCE, 
                    label : "Hotel",
                    isEdit : false
                }
            ],
            itinerary.guideFeeBudget = 0;
            itinerary.guideFeeList = [
                { 
                    guideFee : GUIDE_FEE_RATE, 
                    label : "Hotel",
                    isEdit : false
                }
            ],

            //this.itineraryList.push(itinerary);
            this.itineraryList.splice(position, 0, itinerary);
            this.itineraryList.forEach((itinerary, index) => {
                let id = index + 1;
                itinerary.id = id;
                itinerary.day = "Day " + id;
                itinerary.label = "Flight " + id;
            });
            this.updateMainItineraryList();

            this.initFlightDateTimePicker(itinerary);

            this.$emit('on-change-itinerary-list', this.itineraryList);

           
        },
        removeItinerary(index) {
            console.log(index);
            this.itineraryList.splice(index, 1);
            if (this.itineraryList <= 0) {
                this.itineraryCount = 0;
            } else {
                this.itineraryCount = 1;
                this.itineraryList.forEach((itinerary, index) => {
                    let itineraryId = this.itineraryCount++;
                    itinerary.id = itineraryId;
                    itinerary.day = "Day " + itineraryId;
                    itinerary.date = this.setItineraryDate(index);
                });
            }
           
            this.updateMainItineraryList();
            // this.$emit('on-change-itinerary', tempItineraryList);
            this.$emit('on-change-itinerary', this.itineraryList);
            
        },
        setItineraryDate(index) {
            if (getTourStartDate() != "") {
                return moment(getTourStartDate()).add('days', index).format('MMMM D, YYYY');
            } else {
                return "";
            }
        },
        getGuestCount(){
            return itineraryModule.getGuestCount();
        },
        convertStringToJson(value) {
            //console.log(value);
            if(value){
                return JSON.parse(value.replace("\\", ""));
            }else{
                return {};
            }
        },
        updateMainItineraryList(){
            var App = app._instance;
            App.data.itineraryList = App.ctx.$refs.itineraryFlightBuilder.itineraryList;
        },
        updateItineraryList(){
            var App = app._instance;
            App.ctx.$refs.itineraryFlightBuilder.itineraryList = App.data.itineraryList;
        },
        openSwitchItineraryDialog(index){
            this.selectedItineraryId = index;
            openSwitchItineraryDialog();
        },
        switchItinerary(newPosition){
            let dayCount = 1;
            let oldPosition = this.selectedItineraryId;
            let tempItinerary = this.convertStringToJson(JSON.stringify(this.itineraryList));
            //NEW IMPLEMENTATIONS
            var temp = tempItinerary[oldPosition];
            tempItinerary.splice(oldPosition, 1);
            tempItinerary.splice(newPosition, 0, temp);

            //OLD IMPLEMENTATION
            /* var temp = tempItinerary[oldPosition];
            tempItinerary[oldPosition] = tempItinerary[newPosition];
            tempItinerary[newPosition] = temp;
            console.log(tempItinerary);*/

            tempItinerary.forEach((itinerary, index) => {
                let id = index + 1;
                itinerary.id = id;
                itinerary.day = "Day " + id;
            });
            this.itineraryList = tempItinerary;
            this.updateMainItineraryList();
            this.$emit('on-change-itinerary-list', this.itineraryList);
        },
        duplicateItinerary(currentPosition){
            let tempItinerary = this.convertStringToJson(JSON.stringify(this.itineraryList));
            //CLEAN DATA
            let temp = this.convertStringToJson(JSON.stringify(tempItinerary[currentPosition]));
            let newPosition = currentPosition+1;
            tempItinerary.splice(newPosition, 0, temp);
            tempItinerary.forEach((itinerary, index) => {
                let id = index + 1;
                itinerary.id = id;
                itinerary.day = "Day " + id;
                 console.log(itinerary);
            });
            this.itineraryList = tempItinerary;
            this.updateMainItineraryList();
            this.$emit('on-change-itinerary-list', this.itineraryList);

        },
        searchAirports(type, itinerary) {
            let searchText = type === 'origin'
                ? itinerary.departureAirport
                : itinerary.arrivalAirport;

            let timerName = type === 'origin'
                ? 'originSearchTimer'
                : 'destinationSearchTimer';

            clearTimeout(this[timerName]);

            if (searchText.trim().length < 2) {
                if (type === 'origin') {
                    itinerary.originAirportList = [];
                } else {
                    itinerary.destinationAirportList = [];
                }
                return;
            }

            this[timerName] = setTimeout(() => {
                fetch('rest/api_getall_airport_list.php?search=' + encodeURIComponent(searchText))
                    .then(response => response.json())
                    .then(result => {
                        if (type === 'origin') {
                            itinerary.originAirportList = result.data || [];
                        } else {
                            itinerary.destinationAirportList = result.data || [];
                        }
                    })
                    .catch(error => {
                        console.error('Airport search error:', error);

                        if (type === 'origin') {
                            itinerary.originAirportList = [];
                        } else {
                            itinerary.destinationAirportList = [];
                        }
                    });
            }, 300);

        },

        selectAirport(type, airport, itinerary) {
            let airportText = `${airport.code} - ${airport.airport_name} - ${airport.city}`;

            if (type === 'origin') {
                
                itinerary.departureLocation = airport.city;
                itinerary.departureAirport = airport.airport_name;
                itinerary.departureAirportCode = airport.code;
                itinerary.originAirportList = [];
            } else {

                itinerary.arrivalLocation = airport.city;
                itinerary.arrivalAirport = airport.airport_name;
                itinerary.arrivalAirportCode = airport.code;
                itinerary.destinationAirportList = [];
            }

            this.$emit('on-change-itinerary-list', this.itineraryList);
        },
        searchAirlines(itinerary) {
            clearTimeout(this.airlineSearchTimer);

            if (itinerary.airline.trim().length < 2) {
                itinerary.airlineList = [];
                return;
            }

            this.airlineSearchTimer = setTimeout(() => {
                fetch('rest/api_getall_airline_list.php?search=' + encodeURIComponent(itinerary.airline))
                    .then(response => response.json())
                    .then(result => {
                        itinerary.airlineList = result.data || [];
                    })
                    .catch(error => {
                        console.error('Airline search error:', error);
                        itinerary.airlineList = [];
                    });
            }, 300);

        },

        selectAirline(airline, itinerary) {
            this.selectedAirlineId = airline.id;
            itinerary.airline = `${airline.airline_name || ''}`;
            itinerary.airlineCode = `${airline.iata || ''}`;
            itinerary.airlineLogo = airline.logo;
            itinerary.airlineList = [];
            console.log('Selected Airline ID:', this.selectedAirlineId);

            this.$emit('on-change-itinerary-list', this.itineraryList);
        },
        initFlightDateTimePicker(itinerary) {
            setTimeout(() => {
                let tempItinerary = itinerary;

                if(itinerary.departureDateTime == "" && itinerary.departureDateTime == null){
                    $(`#flight-` + itinerary.id + `-departureDateTime`).datetimepicker({
                        format: 'YYYY-MM-DDTHH:mm'
                    });
                }

                if(itinerary.arrivalDateTime == "" && itinerary.arrivalDateTime == null){
                    $(`#flight-` + itinerary.id + `-arrivalDateTime`).datetimepicker({
                        format: 'YYYY-MM-DDTHH:mm'
                    });
                }

                $(`#flight-` + itinerary.id + `-departureDateTime`).on("input change", function () {

                    let value = $(this).val();
                    itinerary.departureDateTime = value;

                    let arrivalDateTime = getFlightArrivalDateTime(itinerary);
                    let departureDateTime = getFlightDepartureDateTime(itinerary);

                    const isArrivalInvalid = !moment(arrivalDateTime, "YYYY-MM-DDTHH:mm", true).isValid();

                    const isArrivalBeforeDeparture = moment(arrivalDateTime, "YYYY-MM-DDTHH:mm", true)
                        .isBefore(moment(departureDateTime, "YYYY-MM-DDTHH:mm", true));

                    if (isArrivalInvalid || isArrivalBeforeDeparture) {

                        // Add 45 minutes to departure time
                        let newArrivalDateTime = moment(
                            departureDateTime,
                            "YYYY-MM-DDTHH:mm"
                        ).add(45, "minutes").format("YYYY-MM-DDTHH:mm");

                        itinerary.arrivalDateTime = newArrivalDateTime;

                        // Update input display
                        $(`#flight-` + itinerary.id + `-arrivalDateTime`).val(newArrivalDateTime);
                    }
                });

                $(`#flight-` + itinerary.id + `-arrivalDateTime`).on("input", function() { // or use "change" if you need
                    let value = $(this).val();
                    itinerary.arrivalDateTime = value;
                }); 
            }, 1000);
        },
        switchRoute(itinerary){
            // Store departure details temporarily
            const tempDepartureLocation = itinerary.departureLocation;
            const tempDepartureAirport = itinerary.departureAirport;
            const tempDepartureAirportCode = itinerary.departureAirportCode;

            // Swap arrival -> departure
            itinerary.departureLocation = itinerary.arrivalLocation;
            itinerary.departureAirport = itinerary.arrivalAirport;
            itinerary.departureAirportCode = itinerary.arrivalAirportCode;

            // Swap stored departure -> arrival
            itinerary.arrivalLocation = tempDepartureLocation;
            itinerary.arrivalAirport = tempDepartureAirport;
            itinerary.arrivalAirportCode = tempDepartureAirportCode;

            this.$emit('on-change-itinerary-list', this.itineraryList);

        }

    }
});


function getFlightDepartureDateTime(itinerary) {
    return $(`#flight-` + itinerary.id + `-departureDateTime`).val();
}

function getFlightArrivalDateTime(itinerary) {
    return $(`#flight-` + itinerary.id + `-arrivalDateTime`).val();
}
        