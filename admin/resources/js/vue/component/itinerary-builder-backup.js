app.component('itinerary-builder', {
    template: '\
    <div class="card-body" id="itinerary-list-body">\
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
    </div>',

    props: {
        itinerary: {
            type: Object
        }
    },
    data: function() {
        return {
            searchPlacesResults: null,
            location: null,
            showPlacesResults: false,
        }
    },
    methods: {
        
    }
});

