const { createApp } = Vue

var app = createApp({
    created() {
        this.getTourPackageList();
    },
    mounted() {
        this.getTourType();
        this.getTourCategory()

        initializeDatePickers();
    },
    methods: {
        async getTourPackageList() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_tour_package.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                this.tourPackageList = response.data.data;
                this.filteredTourPackageList = this.tourPackageList;
                console.log(this.tourPackageList);
                this.isTableLoaded = true;
            }).catch((e) => {
                console.log(e);
            });
        },
        async getTourType() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_tour_type.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                this.tourTypeList = response.data.data;
            }).catch((e) => {
                console.log(e);
            });
        },
        getTourTypeById(item) {
            let description = "";
            let tourTypeArr = [];
            if (this.tourTypeList.length == 0) {
                return "";
            }
            tourTypeArr = this.tourTypeList.filter(tourType => tourType.id == item.tourTypeId);
            description = tourTypeArr[0].description;
            return description;
        },
        getTourCategory() {
            axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_tour_category.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                this.tourCategoryList = response.data.data;
            }).catch((e) => {
                console.log(e);
            });
        },
        getTourCategoryById(item) {
            let description = "";
            let tourCartegoryArr = [];
            if (this.tourCategoryList.length == 0) {
                return "";
            }
            tourCartegoryArr = this.tourCategoryList.filter(tourCategory => tourCategory.id == item.tourCategoryId);
            description = tourCartegoryArr[0].description;
            return description;
        },
        async createTourPackage() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_create_tour_package.php', {
                method: 'POST',
                mode: 'no-cors',
                data: {
                    id: 5,
                    title: "mama"
                }
            }).then((response) => {
                closeCreatePackageDialog();
                this.getTourPackageList();
                console.log(response);
            }).catch((e) => {
                console.log(e);
            });
        },
        async deletePackage(item) {
            console.log(item);
            if (confirm("Are you sure? You want to delete this package?") == true) {
                let data = JSON.stringify(item);
                await axios('https://tours.wanderlustphtravel.com/admin/rest/api_delete_tour_package.php', {
                    method: 'POST',
                    mode: 'no-cors',
                    data: data
                }).then((response) => {
                    showToastPosition('top-right');
                    //closeUpdateAttractionDialog();
                    this.getTourPackageList();
                    
                }).catch((e) => {
                    console.log(e);
                });
            } 
        },
         initializeDatePickers(){
             initializeDatePickers();
         },
        openTourPackageDialog(data) {
            this.currentTour = data;
            console.log(this.currentTour);
            openUpdatePackageDialog();
        },
        previewItinerary(item){
                console.log(item);
                this.selectedItinerary = item;
        		this.selectedItineraryList = this.convertStringToJson(item.itineraryList);
        		this.selectedPickUpLocationList = this.convertStringToJson(item.pickUpLocationList);
        		this.selectedPickUpLocationList = this.convertStringToJson(item.dropOffLocationList);
                this.selectedItineraryInclusion = this.convertStringToJson(item.itineraryInclusion);
                this.selectedItineraryAdvanceRateList = this.convertStringToJson(item.itineraryAdvanceRateList);
        },
        async updateTourPackage() {
            console.log(this.currentTour);
            let body = encodeURIComponent(JSON.stringify(this.currentTour));
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_update_tour_package.php', {
                method: 'POST',
                data: body
            }).then((response) => {
                closeUpdatePackageDialog();
                this.getTourPackageList();
                console.log(response);
            }).catch((e) => {
                console.log(e);
            });
        },
        getTourList() {
            return TOUR_LIST;
        },
        getTourTypeList() {
            return TOUR_TYPE;
        },
        getTotalPageSize(value) {
            let tourItems = TOUR_LIST.tourItems;
            let tourArr = tourItems.filter(tour => tour.tourType == value);
            let totalPageCount = Math.ceil(tourArr.length / 3);
            return totalPageCount;
        },
        getByTourType(value) {

            let tourItems = TOUR_LIST.tourItems;
            let tourArr = tourItems.filter(tour => tour.tourType == value);
            let tourCategoryArr = [];
            let tourGroup = [];
            tourArr.forEach((tourItem, index) => {

                tourGroup.push(tourItem);
                if (tourGroup.length == 3) {
                    tourCategoryArr.push(tourGroup);
                    tourGroup = [];
                }

                if (index == tourArr.length - 1 && tourGroup.length != 0) {
                    tourCategoryArr.push(tourGroup);
                }
            });

            console.log(tourCategoryArr);
            return tourCategoryArr;
        },
        onTourTypeChange(item) {
            console.log(item);
            this.filteredTourPackageList = this.tourPackageList.filter(tour => {
                if(this.tourTypeId && this.tourCategoryId){
                    return tour.tourTypeId == this.tourTypeId && tour.tourCategoryId == this.tourCategoryId;
                }else{
                    return tour.tourTypeId == this.tourTypeId;
                }
            });
        },
        onTourCategoryChange(item) {
            console.log(item);
            this.filteredTourPackageList = this.tourPackageList.filter(tour => {
                if(this.tourTypeId && this.tourCategoryId){
                    return tour.tourTypeId == this.tourTypeId && tour.tourCategoryId == this.tourCategoryId;
                }else{
                    return tour.tourCategoryId == this.tourCategoryId;
                }
            });
        },
        viewTourPackage(item) {
            let params = ['id=' + item.id, 'title=' + item.title].join('&');
            let base = window.location.origin;
            let pathname = window.location.pathname.replace("tour-package", "view-package");
            console.log(base + pathname + '?' + params);
            window.open(base + pathname + '?' + params);
        },
        getTourUrl(filename) {
            var pathArray = window.location.pathname.split('/');
            let base = window.location.origin;
            let base_url = this.getHomePath();
            let tourUrl = base_url + "tours/" + filename;
            return tourUrl;
        },
        getTourUrl(filename) {
            var pathArray = window.location.pathname.split('/');
            let base = window.location.origin;
            let base_url = this.getHomePath();
            let tourUrl = base_url + "tours/" + filename;
            return tourUrl;
        },
        getBaseUrl() {

            let base_url = this.getHomePath();

            return base_url;
        },
        getHomePath() {
            let base = window.location.origin;
            return this.isProd() ? HOME_PATH_PROD : base + HOME_PATH_LOCAL;
        },
        isProd() {
            return IS_PRODUCTION;
        },
        isActive(index) {
            console.log("index: " + index);
            return index == 0 ? "active" : "";
        },
        getTourTitle(itinerary) {
            if (itinerary.tour != "") {
                return itinerary.tour;
            } else {
                let defaultTourTitle = "";
                if (itinerary.activityList.length > 0) {
                    let tempLocation = [];

                    itinerary.activityList.forEach((activity) => {

                        if (!tempLocation.includes(activity.location)) {
                            tempLocation.push(activity.location);
                            if (defaultTourTitle == "") {
                                defaultTourTitle = activity.location;
                            } else {
                                defaultTourTitle = defaultTourTitle + " + " + activity.location
                            }
                        }
                    });

                    defaultTourTitle = defaultTourTitle + " Tour";
                }
                return defaultTourTitle;
            }
        },
        diplayHotel(itinerary, hotel, index) {
            if (index != (itinerary.hotelList.length - 1)) {
                return hotel.title + ", ";
            } else {
                return hotel.title;
            }
        },
        displayPackageRate() {
            return this.selectedItinerary.packageNetRate.toLocaleString("en-US");
        },
        displayPerPersonRate() {
            return this.selectedItinerary.packagePerPersonRate.toLocaleString("en-US");
        },
        convertStringToJson(value) {
            return JSON.parse(value.replace("\\", ""));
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
        getSelectedPackageTitle(){
            return this.selectedItinerary.title;
        },
        openCreateNewQuotatationDialog() {
            closePreviewPackageDialog();
            openCreateNewQuotatationDialog();

            this.newTitle = "";
            this.newStartDate = this.itineraryStartDate;
            this.newEndDate = this.itineraryEndDate;
       
        },
        closeCreateNewQuotatationDialog() {
            closeDuplicateQuotatationDialog();
        },
        copyItineraryToClipboard() {
            copyItineraryToClipboard();
        },
        getNewGuestCount() {
            return parseInt(this.newGuestCount.adult) + parseInt(this.newGuestCount.child) + parseInt(this.newGuestCount.infant);
        },
        async createCopyQuotation() {


            if (this.newTitle == "") {
                return alert("Please enter title.");
            }

            if (this.getNewGuestCount() == 0) {
                return alert("Please enter guest count.");
            }

            let create = {};
            create.title = this.duplicateTitle
            create.startDate = getNewTourStartDate();
            create.endDate = getNewTourEndDate();
            create.guestCount = this.getNewGuestCount();
            create.adult = this.newGuestCount.adult;
            create.child = this.newGuestCount.child;
            create.infant = this.newGuestCount.infant;
            create.itineraryList = this.selectedItineraryList;
            //save.packageNetRate = this.selectedItinerary.packageNetRate;
            //ssave.packagePerPersonRate = this.selectedItinerary.packagePerPersonRate;
            create.tourCategoryId = this.selectedItinerary.tourCategoryId;
            console.log(create);

            let data = JSON.stringify(create);
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_save_quotation.php', {
                method: 'POST',
                mode: 'no-cors',
                data: data
            }).then((response) => {
                console.log("Quotation successfully duplcated.");
                closeCreateNewQuotatationDialog();
                showToastPosition('top-right');
                let duplcatedId = response.data.data[0].id;
                setTimeout(() => this.redirect(duplcatedId), 2000);

            }).catch((e) => {
                console.log(e);
            });
        },
        redirect(id) {
            window.location.href = "view-itinerary.html?id=" + id;
        },
    },
    data() {
        return {
            page: "Packages",
            pageTitle: "Packages",
            tourPackageList: [],
            filteredTourPackageList:[],
            tourCategoryList: [],
            tourTypeList: [],
            tourCategoryId: null,
            tourTypeId: null,
            selectedItinerary: {},
            selectedItineraryList: [],
            selectedPickUpLocationList: [],
            selectedDropOffLocationList: [],
            selectedItineraryInclusion: [],
            selectedItineraryAdvanceRateList: [],
            createTour: {
                title: "",
                description: "",
                tourTypeId: 1,
                categoryId: 1,
            },
            currentTour: {
                title: "",
                description: "",
                tourTypeId: 1,
                categoryId: 1,
            },
            sample: null,
            newTitle: "",
            newStartDate: null,
            newEndDate: null,
            newGuestCount: {
                adult : 0,
                child : 0,
                infant: 0
            },
            isTableLoaded: false

        }
    },
    components: {

    }
});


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


function closeUpdatePackageDialog() {
    $('#updatePackageDialog').modal('hide');
}

function openUpdatePackageDialog() {
    $('#updatePackageDialog').modal('show');
}

function closeCreatePackageDialog() {
    $('#createPackageDialog').modal('hide');
}

function closePreviewPackageDialog(){
    $('#previewPackageDialog').modal('hide');
}

function setNewStartDate(value) {
    $("#newStartDate").val(moment(value).format('MMMM D, YYYY'));
}

function setNewEndDate(value) {
    $("#newEndDate").val(moment(value).format('MMMM D, YYYY'));
}

function getNewTourStartDate() {
    return $("#newStartDate").val();
}

function getNewTourEndDate() {
    return $("#newEndDate").val();
}

function closeCreateNewQuotatationDialog() {
    $('#createNewQuotatationDialog').modal('hide');
}

function openCreateNewQuotatationDialog() {
    $('#createNewQuotatationDialog').modal('show');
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
        });*/

        $('#newStartDate').datetimepicker({
            format: 'MMMM D, YYYY'
        });

        $('#newEndDate').datetimepicker({
            format: 'MMMM D, YYYY'
        });


        /*$('#flightArrivalDateTime').datetimepicker({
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
        });*/

        $('#newStartDate').on("input", function() { // or use "change" if you need
            // DO SOMETHING
            let value = $(this).val();

            if (getNewTourEndDate() == "" || getNewTourEndDate() == null) {
                $('#newEndDate').val(value);
            } else {
                if (moment(getNewTourEndDate()).isBefore(getNewTourStartDate())) {
                    $('#newEndDate').val(value);
                }
            }

        });

    });
}