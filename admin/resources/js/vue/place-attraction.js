const { createApp } = Vue

var app = createApp({
    created() {
        this.getAllPlaceAttractions()
    },
    mounted() {
        this.getTourType(),
        this.getTourCategory(),
        this.getAllPlaceLocation()
    },
    methods: {
        async getAllPlaceAttractions() {
            // Replaced raw axios with your global apiAgent instance
            await apiAgent.get('api_getall_place_attraction.php')
            .then((response) => {
                if (response.data && response.data.data) {
                    console.log(response.data.data);
                    this.placeAttractionList = response.data.data;
                }
            }).catch((e) => {
                console.error("Attractions Fetch Error: ", e);
            });
        },
        async getAllPlaceLocation() {
            await apiAgent.get('api_getall_place_location.php')
            .then((response) => {
                if (response.data && response.data.data) {
                    console.log(response.data.data);
                    this.placeLocationList = response.data.data;
                }
            }).catch((e) => {
                console.error("Locations Fetch Error: ", e);
            });
        },
        async getTourType() {
            await apiAgent.get('api_getall_tour_type.php')
            .then((response) => {
                if (response.data && response.data.data) {
                    console.log(response.data.data);
                    this.tourTypeList = response.data.data;
                }
            }).catch((e) => {
                console.error("Tour Type Fetch Error: ", e);
            });
        },
        async getTourCategory() {
            await apiAgent.get('api_getall_tour_category.php')
            .then((response) => {
                if (response.data && response.data.data) {
                    this.tourCategoryList = response.data.data;
                }
            }).catch((e) => {
                console.error("Tour Category Fetch Error: ", e);
            });
        },
        getTourTypeById(id) {
            let description = "";
            let tourTypeArr = [];
            if (this.tourTypeList.length == 0) {
                return "";
            }
            tourTypeArr = this.tourTypeList.filter(tourType => tourType.id == id);
            description = tourTypeArr.length > 0 ? tourTypeArr[0].description : "";
            return description;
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
        openAttractionDialog() {
            this.attraction = {
                title: "",
                description: "",
                entranceFee_local: 0,
                entranceFee_foreign: 0,
                parkingFee: 0,
                environmentalFee: 0,
                locationId: 2,
                address: "",
                categoryId: 1,
            };
            console.log(this.attraction);
            opemAttractionDialog();
        },
        async addPlaceAttraction() {
            console.log(this.attraction);

            try {
                // Await the apiAgent POST request, passing the object directly
                const response = await apiAgent.post('api_insert_place_attraction.php', this.attraction);
                
                console.log(response);
                this.attraction = null;
                closeAttractionDialog();
                this.getAllPlaceAttractions();
                showToastPosition('top-right');
                
            } catch (e) {
                console.error("Error inserting place attraction:", e);
            }
        },
        openUpdateAttractionDialog(data) {
            this.attraction = data;
            console.log(this.attraction);
            openUpdateAttractionDialog();
        },
        async updatePlaceAttraction() {
            console.log(this.attraction);

            try {
                // Await the apiAgent POST request, passing the object directly
                const response = await apiAgent.post('api_update_place_attraction.php', this.attraction);
                
                console.log(response);
                closeUpdateAttractionDialog();
                this.getAllPlaceAttractions();
                showToastPosition('top-right');
                
            } catch (e) {
                console.error("Error updating place attraction:", e);
            }
        },
        async deletePlaceAttraction(item) {
            console.log(item);
            let data = JSON.stringify(item);
            await axios('rest/api_delete_place_attraction.php', {
                method: 'POST',
                mode: 'no-cors',
                data: data
            }).then((response) => {
                closeUpdateAttractionDialog();
                this.getAllPlaceAttractions();
                showToastPosition('top-right');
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
           // this.currentTour.tourTypeId = item.src;
           // console.log(a);
        },
        onTourCategoryChange(item) {
            console.log(item);
            //this.currentTour.categoryId = item.src;
            //console.log(a);
        },
        onTourLocationChange(item) {
            console.log(item);
           // this.currentTour.locationId = item.src;
            //console.log(a);
        },
        viewTourPackage(item) {
            let params = ['id=' + item.id, 'title=' + item.title].join('&');
            window.location = 'tour-package-details.html?' + params;
        },

    },
    data() {
        return {
            page: "Packages",
            pageTitle: "Place Attractiond",
            placeLocationList: [],
            placeAttractionList: [],
            tourCategoryList: [],
            tourTypeList: [],
            createTour: {
                title: "",
                description: "",
                tourTypeId: 1,
                categoryId: 1,
                locationId: 1,
            },
            attraction: {
                title: "",
                description: "",
                entranceFee_local: 1,
                entranceFee_foreign: 1,
                parkingFee: 1,
                environmentalFee: 1,
                locationId: 2,
                address: "",
                categoryId: 1,
                notes: "",
                id: 0
            },
            sample: null,
            tourCategoryId: 0,
            tourTypeId: 0,

        }
    },
    components: {

    }
});



$(document).ready(function() {
    //var select2-container  = document.querySelector('.select2-container');
    $(".select2-container").css("display", "block");

    $("#selectPlaceLocation").on("select2:select", function(e) {
        var select_val = $(e.currentTarget).find(':selected').val();
        app._instance.data.currentTour.categoryId = select_val;
        console.log(app._instance.data.currentTour.categoryId);
    });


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

function closeUpdateAttractionDialog() {
    $('#updateAttractionDialog').modal('hide');
}

function openUpdateAttractionDialog() {
    $('#updateAttractionDialog').modal('show');
}

function closeAttractionDialog() {
    $('#createAttractionDialog').modal('hide');
}

function opemAttractionDialog() {
    $('#createAttractionDialog').modal('show');
}