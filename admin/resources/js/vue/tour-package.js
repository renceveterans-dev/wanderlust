const { createApp } = Vue

var app = createApp({
    created() {
        this.getTourPackageList(),
            this.getTotalPageSize("Day Tour")
    },
    mounted() {
        this.getTourType(),
            this.getTourCategory()
    },
    methods: {
        async getTourPackageList() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_tour_package.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                this.tourPackageList = response.data.data;
                console.log(this.tourPackageList);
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
        getTourTypeById(id) {
            let description = "";
            let tourTypeArr = [];
            if (this.tourTypeList.length == 0) {
                return "";
            }
            tourTypeArr = this.tourTypeList.filter(tourType => tourType.id == id);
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
        getTourCategoryById(id) {
            let description = "";
            let tourCartegoryArr = [];
            if (this.tourCategoryList.length == 0) {
                return "";
            }
            tourCartegoryArr = this.tourCategoryList.filter(tourCategory => tourCategory.id == id);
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
        openTourPackageDialog(data) {
            this.currentTour = data;
            console.log(this.currentTour);
            openUpdatePackageDialog();
        },
        previewItinerary(item){
        		this.selectedItinerary = this.convertStringToJson(item.itineraryList);
        		this.selectedPickUpLocationList = this.convertStringToJson(item.pickUpLocationList);
        		this.selectedPickUpLocationList = this.convertStringToJson(item.dropOffLocationList);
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
            this.currentTour.tourTypeId = item.src;
            console.log(a);
        },
        onTourCategoryChange(item) {
            console.log(item);
            this.currentTour.categoryId = item.src;
            console.log(a);
        },
        viewTourPackage(item) {
            let params = ['id=' + item.id, 'title=' + item.title].join('&');
            window.location = 'view-package.html?' + params;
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
    },
    data() {
        return {
            page: "Packages",
            pageTitle: "Packages",
            tourPackageList: [],
            tourCategoryList: [],
            tourTypeList: [],
            selectedItinerary: {},
            selectedItineraryList: [],
            selectedPickUpLocationList: [],
            selectedDropOffLocationList: [],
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
            sample: null

        }
    },
    components: {

    }
});



$(document).ready(function() {
    //var select2-container  = document.querySelector('.select2-container');
    $(".select2-container").css("display", "block");

    $("#selectTourCategory").on("select2:select", function(e) {
        var select_val = $(e.currentTarget).find(':selected').val();
        app._instance.data.currentTour.categoryId = select_val;
        console.log(app._instance.data.currentTour.categoryId);
    });


    $("#selectTourType").on("select2:select", function(e) {
        var select_val = $(e.currentTarget).find(':selected').val();
        app._instance.data.currentTour.tourTypeId = select_val;
        console.log(app._instance.data.currentTour.tourTypeId);

    });


});

function closeUpdatePackageDialog() {
    $('#updatePackageDialog').modal('hide');
}

function openUpdatePackageDialog() {
    $('#updatePackageDialog').modal('show');
}

function closeCreatePackageDialog() {
    $('#createPackageDialog').modal('hide');
}