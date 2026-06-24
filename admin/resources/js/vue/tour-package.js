const { createApp } = Vue

var app = createApp({
    created() {
        
       
    },
    mounted() {
        this.getTourType();
        this.getTourCategory()

        initializeDatePickers();

        // pagination defaults
        this.currentPage = 1;
        this.limit = 10;
        this.totalPages = 0;
        this.tourTypeId = 0;
        this.tourCategoryId = 0;

        this.getTourPackageList();
    },
    methods: {
        async getTourPackageList() {
            this.isTableLoaded = false;
            
            // Using apiAgent.get with a clean params configuration object
            await apiAgent.get('api_getall_tour_package.php', {
                params: {
                    page: this.currentPage,
                    limit: this.limit,
                    tourTypeId: this.tourTypeId,
                    tourCategoryId: this.tourCategoryId,
                    search: this.searchKeyword
                }
            }).then((response) => {
                if (response.data && response.data.data) {
                    this.tourPackageList = response.data.data;
                    this.filteredTourPackageList = this.tourPackageList;
                    
                    // Safe fallback check to prevent crashes if pagination object is missing
                    this.totalPages = response.data.pagination ? response.data.pagination.total_pages : 1;
                    
                    console.log(this.tourPackageList);
                }
                this.isTableLoaded = true;
            }).catch((e) => {
                console.error("Tour Package Fetch Error: ", e);
                this.isTableLoaded = true; // Stop the loader even if the request fails
            });
        },
        nextPage() {
            if (this.currentPage < this.totalPages) {
                this.currentPage++;
                this.getTourPackageList();
            }
        },
        previousPage() {
            if (this.currentPage > 1) {
                this.currentPage--;
                this.getTourPackageList();
            }
        },
        async getTourType() {
            // Updated to use your global apiAgent instance
            await apiAgent.get('api_getall_tour_type.php')
            .then((response) => {
                if (response.data && response.data.data) {
                    this.tourTypeList = response.data.data;
                }
            }).catch((e) => {
                console.error("Tour Type Fetch Error: ", e);
            });
        },

        getTourTypeById(item) {
            let description = "";
            let tourTypeArr = [];
            if (this.tourTypeList.length == 0) {
                return "";
            }
            tourTypeArr = this.tourTypeList.filter(tourType => tourType.id == item.tourTypeId);
            
            // Safe array bounds check to prevent crashing if a type isn't matched
            if (tourTypeArr.length > 0) {
                description = tourTypeArr[0].description;
            }
            return description;
        },

        getTourCategory() {
            // Swapped to apiAgent.get and dropped 'no-cors' code configurations
            apiAgent.get('api_getall_tour_category.php')
            .then((response) => {
                if (response.data && response.data.data) {
                    this.tourCategoryList = response.data.data;
                }
            }).catch((e) => {
                console.error("Tour Category Fetch Error: ", e);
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
            await axios('rest/api_create_tour_package.php', {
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
            if (confirm("Are you sure? You want to delete this package?") === true) {
                
                // apiAgent.post sends the payload cleanly as JSON under the hood
                await apiAgent.post('api_delete_tour_package.php', item)
                .then((response) => {
                    showToastPosition('top-right');
                    // closeUpdateAttractionDialog();
                    this.getTourPackageList();
                }).catch((e) => {
                    console.error("Delete Package Error: ", e);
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
                //console.log(item.itineraryAdvanceRateList);
                this.selectedItineraryAdvanceRateList = this.convertStringToJson(item.itineraryAdvanceRateList)
        },
        async updateTourPackage() {
            console.log(this.currentTour);
            let body = encodeURIComponent(JSON.stringify(this.currentTour));
            await axios('rest/api_update_tour_package.php', {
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
            this.currentPage = 1;
            this.getTourPackageList();
            // this.filteredTourPackageList = this.tourPackageList.filter(tour => {
            //     if(this.tourTypeId && this.tourCategoryId){
            //         return tour.tourTypeId == this.tourTypeId && tour.tourCategoryId == this.tourCategoryId;
            //     }else{
            //         return tour.tourTypeId == this.tourTypeId;
            //     }
            // });
        },
        onTourCategoryChange(item) {
            console.log(item);
            this.currentPage = 1;
            this.getTourPackageList();
            // this.filteredTourPackageList = this.tourPackageList.filter(tour => {
            //     if(this.tourTypeId && this.tourCategoryId){
            //         return tour.tourTypeId == this.tourTypeId && tour.tourCategoryId == this.tourCategoryId;
            //     }else{
            //         return tour.tourCategoryId == this.tourCategoryId;
            //     }
            // });
        },
        onSearch(event){
            let searchParam = event.target.value;
            this.filteredTourPackageList = this.tourPackageList.filter(tour => {
                if(searchParam != ''){
                    return tour.title.includes(searchParam);
                }else{
                    return true;
                }
            });
        },
        onNewGuestCountChange(item) {
           let itemCount = parseInt(event.target.value);

           console.log(getNewTourStartDate());

        },
        checkNewGuestCount(){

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
            try{
                let newValue = this.replaceEmptyQuotes(value);
                 return JSON.parse(newValue.replace("\\", ""));
             }catch(e){
                console.log(e);
                return {};
             }
           
        },
        replaceEmptyQuotes(input) {
            return input.replace(/(?<!:)(?<!\w)""(?!\w)/g, '"');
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
        getSelectedPackageHotel() {
            let hotelName = "";
            this.selectedItineraryList.forEach((itinerary) =>{
                if(itinerary.hotelClass.hotelListStr != null && itinerary.hotelClass.hotelListStr != ""){
                    hotelName = itinerary.hotelClass.hotelListStr;
                }
            });
            return hotelName;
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

            let duplcateItineraryList = this.selectedItineraryList;
            duplcateItineraryList.forEach((itinerary) => {
                itinerary.date = null;
                itinerary.startDate = "";
                itinerary.endDate = "";
            });

            // Constructed object mapping directly instead of standard mutations
            let create = {
                title: this.newTitle,
                guestCount: this.getNewGuestCount(),
                startDate: getNewTourStartDate(),
                endDate: getNewTourEndDate(),
                adult: this.newGuestCount.adult,
                child: this.newGuestCount.child,
                infant: this.newGuestCount.infant,
                itineraryList: duplcateItineraryList,
                tourCategoryId: this.selectedItinerary.tourCategoryId
            };

            console.log(create);

            try {
                // apiAgent prefixes the baseURL and serializes the 'create' payload automatically
                const response = await apiAgent.post('api_save_quotation.php', create);

                console.log("Quotation successfully duplicated.");
                closeCreateNewQuotatationDialog();
                showToastPosition('top-right');

                // Safely access nested response parameters via optional chaining
                const duplicatedData = response.data?.data?.[0];
                if (duplicatedData) {
                    setTimeout(() => this.viewItinerary(duplicatedData), 2000);
                } else {
                    console.warn("Unexpected response structure: data target missing.");
                }

            } catch (error) {
                console.error("Error creating duplicate quotation:", error);
            }
        },
        viewItinerary(item) {
            let params = ['id=' + item.id, 'title=' + item.title].join('&');
            let base = window.location.origin;
            let pathname = window.location.pathname.replace("tour-package", "view-itinerary");
            console.log(base + pathname + '?' + params);
            window.open(base + pathname + '?' + params);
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
            tourCategoryId: 0,
            tourTypeId: 0,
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
            isTableLoaded: false,
            searchParam: "",
            tourCategory: TOUR_CATEGORY,
            currentPage: 1,
            limit:  10,
            totalPages: 0,
            searchKeyword: '',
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

        $('#newStartDate').datetimepicker({
            format: 'MMMM D, YYYY'
        });

        $('#newEndDate').datetimepicker({
            format: 'MMMM D, YYYY'
        });

        $('#newStartDate').on("input", function() { // or use "change" if you need
            let value = $(this).val();
            App.data.newStartDate = value;

            if (getNewTourEndDate() == "" || getNewTourEndDate() == null) {
                $('#newEndDate').val(value);
                App.data.newEndDate = value;
            } else {
                if (moment(new Date(getNewTourEndDate())).isBefore(getNewTourStartDate())) {
                    $('#newEndDate').val(value);
                     App.data.newEndDate = value;
                }
            }

        });

        $('#newEndDate').on("input", function() { // or use "change" if you need
            let value = $(this).val();
            App.data.newEndDate = value;
        });

    });
}