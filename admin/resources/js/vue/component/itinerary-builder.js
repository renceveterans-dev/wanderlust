app.component('itinerary-builder', {
    template: '\
    <div class="card-body" id="itinerary-list-body">\
        <div class="itinerary-box horizontal-scrollable">\
            <div v-if="itineraryList == 0" >\
                <button type="button" class="btn btn-transparent btn-link" @click="addItinerary(0)"><i class="ik ik-plus"></i>Add Day</button>\
                <br>\
            </div>\
            <div v-else v-for="(itinerary, index) in itineraryList" id="itinerary-card" style="width: 400px;margin-left: 10px;">\
                <div class="card task-board">\
                    <div class="card-header">\
                        <div class="card-header-right" style=" padding-right:10px;">\
                            <button type="button" class="btn btn-transparent btn-link" @click="addActivity(itinerary)"><i class="ik ik-plus"></i>Add Activity</button> <button type="button" class="btn btn-transparent btn-link" @click="addItinerary(index)"><i class="ik ik-plus"></i>Add Day</button>\
                            <button type="button" class="btn btn-transparent btn-link" style="padding:0;" @click="removeItinerary(index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                            <button type="button" class="btn btn-transparent btn-link" style="padding:0;" @click="openSwitchItineraryDialog(index)"><i class="ik ik-repeat"></i></button>\
                            <button type="button" class="btn btn-transparent btn-link" style="padding:0;" @click="duplicateItinerary(index)"><i class="ik ik-copy"></i></button>\
                        </div>\
                        <h3 class="display-block itinerary-subtitle "><br><br>\
                            <span class="itinerary-subtitle-left"> {{ itinerary.day }}: </span>\
                            <span v-if="!isTourTitleEditing(itinerary)" class="itenerary-subtitle-form"> {{ diplayTourTitle(itinerary) }}</span>\
                            <input v-else v-model="itinerary.tour" type="text" class="form-control itenerary-subtitle-form" placeholder="Enter itinerary tour title">\
                            <button class="btn btn-transparent btn-link center-delete-btn itinerary-subtitle-btn"><i @click="editTourTitle($event, itinerary, index)" class="ik ik-edit f-16 text-primary"></i></button>\
                        </h3>\
                        <p class="itinerary-date">{{ itinerary.date }}</p>\
                    </div>\
                    <div class="card-body">\
                        <p></br>Transporation - {{  getTransportationBudget(itinerary) }}</p>\
                        <div class="dd" data-plugin="nestable">\
                            <ol v-sortable @end="onItineraryOrderChange" class="dd-list">\
                                <div v-if="itinerary.transportationList == 0">\
                                    <button type="button" class="btn btn-transparent btn-link" @click="addActivity(itinerary, `transportation`)"><i class="ik ik-plus"></i>Add Transporation</button>\
                                </div>\
                                <li v-else class="dd-item" data-id="1" v-for="(transportation, index) in itinerary.transportationList">\
                                    <div class="display-flex" :class="transportation-element">\
                                        <div class="dd-handle">\
                                            <p>{{ transportation.title }}</p>\
                                        </div>\
                                        <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="removeTransportation(itinerary, index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                                    </div>\
                                </li>\
                            </ol>\
                        </div>\
                        <p><br>Itinerary - {{ getActivityBudget(itinerary) }}</p>\
                        <div class="dd" data-plugin="nestable">\
                            <div v-if="itinerary.activityList.length == 0 && itinerary.pickUpLocationList == 0 && itinerary.dropOffLocationList == 0">\
                                <button type="button" class="btn btn-transparent btn-link" @click="addActivity(itinerary, `activity`)"><i class="ik ik-plus"></i>Add Activity</button>\
                            </div>\
                            <div v-else >\
                                <ol class="dd-list">\
                                    <li  class="dd-item" data-id="1" v-for="(activity, index) in itinerary.pickUpLocationList">\
                                        <div class="display-flex" :class="getActivityElement(activity)">\
                                            <div class="dd-handle">\
                                                <p v-if="!isEditingActivity(itinerary, activity)">\
                                                    <span v-if="activity.title">{{ activity.title }}</span>\
                                                    <span v-else><i>Empty Activity</i></span>\
                                                </p>\
                                                <textarea v-else v-model="activity.title" row="1" class="form-control" placeholder="Enter itinerary title"></textarea>\
                                            </div>\
                                            <button  class="btn btn-transparent btn-link center-delete-btn"><i  @click="editActivity($event, itinerary, activity, index)" class="ik ik-edit f-16 text-primary"></i></button>\
                                            <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="removePickup(itinerary, index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                                            <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="addEmptyActivity(itinerary, index)"><i class="ik ik-plus f-16 text-primary"></i></button>\
                                        </div>\
                                    </li>\
                                </ol>\
                                <ol v-sortable @ready="onItineraryReady" @end="onItineraryOrderChange($event, itinerary.activityList)" class="dd-list">\
                                    <li class="dd-item" v-for="(activity, index) in itinerary.activityList" :id="index" :key="activity">\
                                        <div class="display-flex" :class="getActivityElement(activity)">\
                                            <div class="dd-handle">\
                                                <p v-if="!isEditingActivity(itinerary, activity)">\
                                                    <span v-if="activity.title">{{ activity.title }}</span>\
                                                    <span v-else><i>Empty Activity</i></span>\
                                                </p>\
                                                <textarea v-else v-model="activity.title" row="1" min-height="" type="text" class="form-control" placeholder="Enter itinerary title"></textarea>\
                                            </div>\
                                            <button  class="btn btn-transparent btn-link center-delete-btn"><i  @click="editActivity($event, itinerary, activity, index)" class="ik ik-edit f-16 text-primary"></i></button>\
                                            <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="removeActivity(itinerary, index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                                            <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="addEmptyActivity(itinerary, index)"><i class="ik ik-plus f-16 text-primary"></i></button>\
                                        </div>\
                                    </li>\
                                </ol>\
                                <ol class="dd-list">\
                                    <li class="dd-item" data-id="1" v-for="(activity, index) in itinerary.dropOffLocationList">\
                                        <div class="display-flex" :class="getActivityElement(activity)">\
                                            <div class="dd-handle">\
                                                <p v-if="!isEditingActivity(itinerary, activity)">{{ activity.title }}</p>\
                                                <input v-else v-model="activity.title" type="text" class="form-control" placeholder="Enter itinerary title">\
                                            </div>\
                                            <button  class="btn btn-transparent btn-link center-delete-btn"><i  @click="editActivity($event, itinerary, activity, index)" class="ik ik-edit f-16 text-primary"></i></button>\
                                            <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="removeDropoff(itinerary, index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                                            <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="addEmptyActivity(itinerary, index)"><i class="ik ik-plus f-16 text-primary"></i></button>\
                                        </div>\
                                    </li>\
                                </ol>\
                            </div>\
                        </div>\
                        <p><br>Hotel - {{ getHotelBudget(itinerary) }}</p>\
                        <div class="dd" data-plugin="nestable">\
                            <ol v-sortable class="dd-list">\
                                <div v-if="itinerary.hotelList == 0">\
                                    <button type="button" class="btn btn-transparent btn-link" @click="addHotel(itinerary, `hotel`)"><i class="ik ik-plus"></i>Add Hotel</button>\
                                </div>\
                                <li v-else class="dd-item" data-id="1" v-for="(hotel, index) in itinerary.hotelList">\
                                    <div class="display-flex" :class="getActivityElement(hotel)">\
                                        <div class="dd-handle">\
                                            <p v-if="!isEditingHotel(hotel)"> {{ hotel.title }}</p>\
                                            <input v-else v-model="hotel.title" type="text" class="form-control" placeholder="Enter itinerary title">\
                                        </div>\
                                        <button  class="btn btn-transparent btn-link center-delete-btn"><i  @click="editHotel($event,hotel, index)" class="ik ik-edit f-16 text-primary"></i></button>\
                                        <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="removeHotel(itinerary, index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                                </li>\
                            </ol>\
                        </div>\
                        <p><br>Guide Fee - {{ itinerary.guideFeeBudget }} </p>\
                        <div class="dd" data-plugin="nestable">\
                            <ol v-sortable class="dd-list">\
                                <div v-if="itinerary.guideFee == 0">\
                                    <button type="button" class="btn btn-transparent btn-link"><i class="ik ik-plus"></i>Add Guide Fee</button>\
                                </div>\
                                <li v-else class="dd-item" data-id="1" v-for="(guideFee, index) in itinerary.guideFeeList">\
                                    <div class="display-flex" :class="getActivityElement(guideFee)">\
                                        <div class="dd-handle">\
                                            <p v-if="!isEditingGuideFee(guideFee)"> {{ guideFee.guideFee }}</p>\
                                            <input v-else v-model="guideFee.guideFee" type="text" class="form-control" placeholder="Enter Guide Fee">\
                                        </div>\
                                        <button  class="btn btn-transparent btn-link center-delete-btn"><i  @click="editGuideFee($event,guideFee, index)" class="ik ik-edit f-16 text-primary"></i></button>\
                                        <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="removeGuideFee($event, itinerary, index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                                </li>\
                            </ol>\
                        </div>\
                        <p><br>Driver Allowance - {{ itinerary.driveFeeBudget }}</p>\
                        <div class="dd" data-plugin="nestable">\
                            <ol v-sortable class="dd-list">\
                                <div v-if="itinerary.guideFee == 0">\
                                    <button type="button" class="btn btn-transparent btn-link"><i class="ik ik-plus"></i>Add Driver Allowance</button>\
                                </div>\
                                <li v-else class="dd-item" data-id="1" v-for="(driverFee, index) in itinerary.driverFeeList">\
                                    <div class="display-flex" :class="getActivityElement(driverFee)">\
                                        <div class="dd-handle">\
                                            <p v-if="!isEditingDriverFee(driverFee)"> {{ driverFee.driverFee }}</p>\
                                            <input v-else v-model="driverFee.driverFee" type="text" class="form-control" placeholder="Enter Driver Fee">\
                                        </div>\
                                        <button  class="btn btn-transparent btn-link center-delete-btn"><i  @click="editDriverFee($event,driverFee, index)" class="ik ik-edit f-16 text-primary"></i></button>\
                                        <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="removeDriverFee($event, itinerary, index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                                </li>\
                            </ol>\
                        </div>\
                        <!--<p></br>Others - {{ getOthersBudget(itinerary) }}</p>\
                        <div class="dd" data-plugin="nestable">\
                            <ol v-sortable class="dd-list">\
                                <div v-if="itinerary.otherList == 0">\
                                    <button type="button" class="btn btn-transparent btn-link" @click="addOtherItem(itinerary, `hotel`)"><i class="ik ik-plus"></i>Add Other item</button>\
                                </div>\
                                <li v-else class="dd-item" data-id="1" v-for="(others, index) in itinerary.otherList">\
                                    <div class="display-flex" :class="getActivityElement(others)">\
                                        <div class="dd-handle">\
                                            <p v-if="!isEditingOthers(others)"> {{ others.title }}</p>\
                                            <input v-else v-model="others.title" type="text" class="form-control" placeholder="Enter iitem title">\
                                        </div>\
                                        <button  class="btn btn-transparent btn-link center-delete-btn"><i  @click="editOthers($event,hotel, index)" class="ik ik-edit f-16 text-primary"></i></button>\
                                        <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="removeOthers(itinerary, index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                                </li>\
                            </ol>\
                        </div>-->\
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
        console.log("itinerary-builder mounteed.");
    },
    created: function(){
        console.log("itinerary-builder created.");
    },

    watch: {
        itineraryData: function(newVal, oldval){
            console.log("data change.");
            console.log(newVal);
            this.itineraryList = this.convertStringToJson(newVal.itineraryList);
        }
    },
        
    data: function() {
        return {
           itineraryTitle: "",
           itineraryGuestCount : null,
           itineraryList : [],
           itineraryStartDate: null,
           selectedItinerary : null,
           selectedTransportation: null,
           selectedActivity: null,
           selectedPickUpLocations: null,
           selectedDropOffLocations: null,
           selectedElementType: null,
           isEdit: false,
           isEditId: null,
           itineraryHotelClassList: [],
           hotelClassList: [],
           selectedItineraryId: null,
        }
    },
    methods: {
        initiallize(){
            console.log("initiallize itinerary builder.")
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
            let position = index + 1;
            this.itineraryCount = this.itineraryList.length+1;
            let itineraryId = position + 1;
            let itinerary = {};
            itinerary.id = itineraryId;
            itinerary.day = "Day " + itineraryId;
            itinerary.startDate = this.itineraryStartDate;
            itinerary.title = this.itineraryTitle;
            itinerary.guestCount = this.getGuestCount();
            itinerary.tour = "";
            itinerary.endDate = "";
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
            });
            this.updateMainItineraryList();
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
            this.$emit('on-change-itinerary', tempItineraryList);
        },
        setItineraryDate(index) {
            if (getTourStartDate() != "") {
                return moment(getTourStartDate()).add('days', index).format('MMMM D, YYYY');
            } else {
                return "";
            }
        },
        getTransportationBudget(itinerary){
            return itinerary.transportationBudget;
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
            this.$emit('on-change-itinerary-list', this.itineraryList);
        },
        addActivity(itinerary, elementType) {

            let selectedDay = itinerary.day;
            this.selectedItinerary = itinerary;
            this.selectedElementType = elementType;
            this.$emit('on-select-itinerary', this.selectedItinerary);
            if (this.getGuestCount() == 0) {
                openGuestCountDialog("Add Transporation");
                return
            }
            openPlaceAttractionPickerDialog();
            this.selectedActivity = [];
            this.$emit('on-change-itinerary-list', this.itineraryList);
            
        },
        addEmptyActivity(itinerary, index = null){
            let selectedDay = itinerary.day;
            this.selectedItinerary = itinerary;

            console.log("Add empty activity.");
            let item = {};
            item.title = "";
            item.label = "PickUp";
            item.id = Math.floor(Math.random() * 1000000);
            console.log(itinerary);

            if(index == null){
                itinerary.activityList.push(item);
            }else{
                itinerary.activityList.splice(index+1, 0, item);
            }
            
            this.$emit('on-change-itinerary-list', this.itineraryList);
        },
        getActivityBudget(itinerary){
            return itinerary.activityBudget;
        },
        getActivityElement(activity) {
            if(activity != null){
                if (activity.label == "transportation") {
                    return "transportation-element";
                } else if (activity.label == "PickUp" || activity.label == "DropOff") {
                    return "location-point-element";
                } else if (activity.label == "Hotel") {
                   return "hotel-element";
                } else {
                    return "activity-element";
                }
            }
        },
        isEditingActivity(itinerary, activity) {
            return itinerary.id +""+activity.id == this.isEditId && this.isEdit;
        },
        editActivity(event, itinerary, activity, index) {
            var button = event.target;
            var icon = button;

            if (!this.isEdit) {
                this.isEditId = itinerary.id +""+activity.id;
                this.isEdit = true;
                icon.className = "ik ik-check f-16 text-success";
            } else {
                this.isEditId = null;
                this.isEdit = false;
                icon.className = "ik ik-edit f-16 text-primary";
            }
            this.$emit('on-change-itinerary-list', this.itineraryList);
        },
        removeActivity(item, index) {
            this.itineraryList.forEach((itinerary) => {
                if (itinerary.day == item.day) {
                    let activity =  itinerary.activityList[index];
                    itinerary.activityList.splice(index, 1);
                   /* let pos = itinerary.noteItemList.indexOf(activity.motes);
                    itinerary.noteItemList.splice( pos, 1);*/
                    itinerary.noteItemList = itinerary.noteItemList.filter(v => v !== activity.notes);
                    //console.log(itinerary);
                }
            });
            this.$emit('on-change-itinerary-list', this.itineraryList);
        },
        removePickup(item, index) {
            this.itineraryList.forEach((itinerary) => {
                if (itinerary.day == item.day) {
                    itinerary.pickUpLocationList.splice(index, 1);
                }
            });
            this.$emit('on-change-itinerary-list', this.itineraryList);
        },
        removeDropoff(item, index) {
            this.itineraryList.forEach((itinerary) => {
                if (itinerary.day == item.day) {
                    itinerary.dropOffLocationList.splice(index, 1);
                }
            });
            this.$emit('on-change-itinerary-list', this.itineraryList);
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
            this.$emit('on-change-itinerary-list', this.itineraryList);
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
            this.$emit('on-change-itinerary-list', this.itineraryList);
        },
        removeDriverFee(event, itinerary, index){
            console.log(itinerary.driverFeeList);
            itinerary.driverFeeList[0].driverFee = 0;
            this.$emit('on-change-itinerary-list', this.itineraryList);
        },
        removeGuideFee(event, itinerary, index){
            console.log(itinerary.guideFeeList);
            itinerary.guideFeeList[0].guideFee = 0;
            this.$emit('on-change-itinerary-list', this.itineraryList);
        },
        getGuideFeeBudget(itinerary){
            return itinerary.transportationBudget;
        },
        addHotel(itinerary, elementType) {

            let selectedDay = itinerary.day;
            this.selectedItinerary = itinerary;
            this.selectedElementType = elementType;

            this.$emit('on-select-itinerary', this.selectedItinerary);


            if (this.getGuestCount() == 0) {
                openGuestCountDialog("Add Hotel");
                return
            }
            openHotelPickerDialog();
            this.itineraryHotelClassList = [];
            this.$emit('on-change-itinerary-list', this.itineraryList);

        },
        removeHotel(item, index){
            this.itineraryList.forEach((itinerary) => {
                if (itinerary.day == item.day) {
                    itinerary.hotelList.splice(index, 1);

                    if(itinerary.hotelList.length == 0){
                        itinerary.hotelBudget = 0;
                        itinerary.hotelRate = 0;
                    }
                }
            });
            this.$emit('on-change-itinerary-list', this.itineraryList);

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
            this.$emit('on-change-itinerary-list', this.itineraryList);
        },
        getHotelBudget(itinerary){
            return itinerary.hotelBudget;
        },
        diplayTourTitle(itinerary){
            let defaultTourTitle = "";
            if (itinerary.tour != "") {
                return itinerary.tour;
            } else {
                //console.log(itinerary.locations);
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
            App.data.itineraryList = App.ctx.$refs.itineraryBuilder.itineraryList;
        },
        updateItineraryList(){
            var App = app._instance;
            App.ctx.$refs.itineraryBuilder.itineraryList = App.data.itineraryList;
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

        }

    }
});

/*    <div class="card-body" id="itinerary-list-body">\
        <div class="itinerary-box horizontal-scrollable">\
            <div v-if="itineraryList == 0" >\
                <button type="button" class="btn btn-transparent btn-link" @click="addItinerary()"><i class="ik ik-plus"></i>Add Day</button>\
                <br>\
            </div>\
            <div v-else v-for="(itinerary, index) in itineraryList" id="itinerary-card" style="width: 400px;margin-left: 10px;">\
                <div class="card task-board">\
                    <div class="card-header">\
                        <div class="card-header-right">\
                            <button type="button" class="btn btn-transparent btn-link" @click="addActivity(itinerary)"><i class="ik ik-plus"></i>Add Activity</button> <button type="button" class="btn btn-transparent btn-link" @click="addItinerary()"><i class="ik ik-plus"></i>Add Day</button>\
                            <button type="button" class="btn btn-transparent btn-link" @click="removeItinerary(index)"><i class="ik ik-plus"></i>Remove</button>\
                        </div>\
                        <h3 class="display-block itinerary-subtitle "><br><br>\
                            <span class="itinerary-subtitle-left"> {{ itinerary.day }}: </span>\
                            <span v-if="!isTourTitleEditing(itinerary)" class="itenerary-subtitle-form"> {{ diplayTourTitle(itinerary) }}</span>\
                            <input v-else v-model="itinerary.tour" type="text" class="form-control itenerary-subtitle-form" placeholder="Enter itinerary tour title">\
                            <button class="btn btn-transparent btn-link center-delete-btn itinerary-subtitle-btn"><i @click="editTourTitle($event, itinerary, index)" class="ik ik-edit f-16 text-primary"></i></button>\
                        </h3>\
                        <p class="itinerary-date">{{ itinerary.date }}</p>\
                    </div>\
                    <div class="card-body">\
                        <p></br>Transporation - {{  getTransportationBudget(itinerary) }}</p>\
                        <div class="dd" data-plugin="nestable">\
                            <ol v-sortable @end="onItineraryOrderChange" class="dd-list">\
                                <div v-if="itinerary.transportationList == 0">\
                                    <button type="button" class="btn btn-transparent btn-link" @click="addActivity(itinerary, "transportation")"><i class="ik ik-plus"></i>Add Transporation</button>\
                                </div>\
                                <li v-else class="dd-item" data-id="1" v-for="(transportation, index) in itinerary.transportationList">\
                                    <div class="display-flex" :class="transportation-element">\
                                        <div class="dd-handle">\
                                            <p>{{ transportation.title }}</p>\
                                        </div>\
                                        <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="removeTransportation(itinerary, index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                                    </div>\
                                </li>\
                            </ol>\
                        </div>\
                        <p></br>Itinerary - {{ getActivityBudget(itinerary) }}</p>\
                        <div class="dd" data-plugin="nestable">\
                            <div v-if="itinerary.pickUpLocationList.length == 0 && itinerary.activityList.length == 0 && itinerary.dropOffLocationList.length == 0">\
                                <button type="button" class="btn btn-transparent btn-link" @click="addActivity(itinerary, "activity")"><i class="ik ik-plus"></i>Add Activity</button>\
                            </div>\
                            <div v-else >\
                            <ol class="dd-list">\
                                <li  class="dd-item" data-id="1" v-for="(activity, index) in itinerary.pickUpLocationList">\
                                    <div class="display-flex" :class="getActivityElement(activity)">\
                                        <div class="dd-handle">\
                                            <p v-if="!isEditing(activity)">Pickup from {{ activity.title }}</p>\
                                            <input v-else v-model="activity.title" type="text" class="form-control" placeholder="Enter itinerary title">\
                                        </div>\
                                        <button  class="btn btn-transparent btn-link center-delete-btn"><i  @click="editActivity($event,activity, index)" class="ik ik-edit f-16 text-primary"></i></button>\
                                        <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="removePickup(itinerary, index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                                    </div>\
                                </li>\
                            </ol>\
                            <ol v-sortable @ready="onItineraryReady" @end="onItineraryOrderChange($event, itinerary.activityList)" class="dd-list">\
                                <li class="dd-item" v-for="(activity, index) in itinerary.activityList" :id="index" :key="activity">\
                                    <div class="display-flex" :class="getActivityElement(activity)">\
                                        <div class="dd-handle">\
                                            <p v-if="!isEditing(activity)">{{ activity.title }}</p>\
                                            <input v-else v-model="activity.title" type="text" class="form-control" placeholder="Enter itinerary title">\
                                        </div>\
                                        <button  class="btn btn-transparent btn-link center-delete-btn"><i  @click="editActivity($event,activity, index)" class="ik ik-edit f-16 text-primary"></i></button>\
                                        <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="removeActivity(itinerary, index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                                    </div>\
                                </li>\
                            </ol>\
                            <ol class="dd-list">\
                                <li class="dd-item" data-id="1" v-for="(activity, index) in itinerary.dropOffLocationList">\
                                    <div class="display-flex" :class="getActivityElement(activity)">\
                                        <div class="dd-handle">\
                                            <p v-if="!isEditing(activity)">Drop off to {{ activity.title }}</p>\
                                            <input v-else v-model="activity.title" type="text" class="form-control" placeholder="Enter itinerary title">\
                                        </div>\
                                        <button  class="btn btn-transparent btn-link center-delete-btn"><i  @click="editActivity($event,activity, index)" class="ik ik-edit f-16 text-primary"></i></button>\
                                        <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="removeDropoff(itinerary, index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                                    </div>\
                                </li>\
                            </ol>\
                            </div>\
                        </div>\
                        <p></br>Hotel - {{ getHotelBudget(itinerary) }}</p>\
                        <div class="dd" data-plugin="nestable">\
                            <ol v-sortable class="dd-list">\
                                <div v-if="itinerary.hotelList == 0">\
                                    <button type="button" class="btn btn-transparent btn-link" @click="addHotel(itinerary, "hotel")"><i class="ik ik-plus"></i>Add Hotel</button>\
                                </div>\
                                <li v-else class="dd-item" data-id="1" v-for="(hotel, index) in itinerary.hotelList">\
                                    <div class="display-flex" :class="getActivityElement(hotel)">\
                                        <div class="dd-handle">\
                                            <p v-if="!isEditingHotel(hotel)"> {{ hotel.title }}</p>\
                                            <input v-else v-model="hotel.title" type="text" class="form-control" placeholder="Enter itinerary title">\
                                        </div>\
                                        <button  class="btn btn-transparent btn-link center-delete-btn"><i  @click="editHotel($event,hotel, index)" class="ik ik-edit f-16 text-primary"></i></button>\
                                        <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="removeHotel(itinerary, index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                                </li>\
                            </ol>\
                        </div>\
                        <p></br>Guide Fee - 0</p>\
                        <div class="dd" data-plugin="nestable">\
                            <ol v-sortable class="dd-list">\
                                <div v-if="itinerary.guideFee == 0">\
                                    <button type="button" class="btn btn-transparent btn-link"><i class="ik ik-plus"></i>Add Guide Fee</button>\
                                </div>\
                                <li v-else class="dd-item" data-id="1" v-for="(guideFee, index) in itinerary.guideFeeList">\
                                    <div class="display-flex" :class="getActivityElement(guideFee)">\
                                        <div class="dd-handle">\
                                            <p v-if="!isEditingGuideFee(guideFee)"> {{ guideFee.guideFee }}</p>\
                                            <input v-else v-model="guideFee.guideFee" type="text" class="form-control" placeholder="Enter Guide Fee">\
                                        </div>\
                                        <button  class="btn btn-transparent btn-link center-delete-btn"><i  @click="editGuideFee($event,guideFee, index)" class="ik ik-edit f-16 text-primary"></i></button>\
                                        <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="removeHotel(itinerary, index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                                </li>\
                            </ol>\
                        </div>\
                        <p></br>Driver Allowance - 0</p>\
                        <div class="dd" data-plugin="nestable">\
                            <ol v-sortable class="dd-list">\
                                <div v-if="itinerary.guideFee == 0">\
                                    <button type="button" class="btn btn-transparent btn-link"><i class="ik ik-plus"></i>Add Driver Allowance</button>\
                                </div>\
                                <li v-else class="dd-item" data-id="1" v-for="(driverFee, index) in itinerary.driverFeeList">\
                                    <div class="display-flex" :class="getActivityElement(driverFee)">\
                                        <div class="dd-handle">\
                                            <p v-if="!isEditingDriverFee(driverFee)"> {{ driverFee.driverFee }}</p>\
                                            <input v-else v-model="driverFee.driverFee" type="text" class="form-control" placeholder="Enter Driver Fee">\
                                        </div>\
                                        <button  class="btn btn-transparent btn-link center-delete-btn"><i  @click="editDriverFee($event,driverFee, index)" class="ik ik-edit f-16 text-primary"></i></button>\
                                        <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="removeHotel(itinerary, index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                                </li>\
                            </ol>\
                        </div>\
                        <p></br>Others - {{ getOthersBudget(itinerary) }}</p>\
                        <div class="dd" data-plugin="nestable">\
                            <ol v-sortable class="dd-list">\
                                <div v-if="itinerary.otherList == 0">\
                                    <button type="button" class="btn btn-transparent btn-link" @click="addOtherItem(itinerary, "hotel")"><i class="ik ik-plus"></i>Add Other item</button>\
                                </div>\
                                <li v-else class="dd-item" data-id="1" v-for="(others, index) in itinerary.otherList">\
                                    <div class="display-flex" :class="getActivityElement(others)">\
                                        <div class="dd-handle">\
                                            <p v-if="!isEditingOthers(others)"> {{ others.title }}</p>\
                                            <input v-else v-model="others.title" type="text" class="form-control" placeholder="Enter iitem title">\
                                        </div>\
                                        <button  class="btn btn-transparent btn-link center-delete-btn"><i  @click="editOthers($event,hotel, index)" class="ik ik-edit f-16 text-primary"></i></button>\
                                        <button type="button" class="btn btn-transparent btn-link center-delete-btn" @click="removeOthers(itinerary, index)"><i class="ik ik-trash-2 f-16 text-red"></i></button>\
                                </li>\
                            </ol>\
                        </div>\
                    </div>\
                </div>\
            </div>\
        </div>\
    </div>'*/
