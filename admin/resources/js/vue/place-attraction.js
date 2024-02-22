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
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_place_attraction.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                console.log(response.data.data);
                this.placeAttractionList = response.data.data;
            }).catch((e) => {
                console.log(e);
            });
        },
        async getAllPlaceLocation() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_place_location.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                console.log(response.data.data);
                this.placeLocationList = response.data.data;
            }).catch((e) => {
                console.log(e);
            });
        },
        async getTourType() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_tour_type.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                console.log(response.data.data);
                this.tourTypeList = response.data.data;
            }).catch((e) => {
                console.log(e);
            });
        },
        async getTourCategory() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_tour_category.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                this.tourCategoryList = response.data.data;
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
            let data = JSON.stringify(this.attraction);
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_insert_place_attraction.php', {
                method: 'POST',
                mode: 'no-cors',
                data: data
            }).then((response) => {
                this.attraction = null;
                closeAttractionDialog();
                this.getAllPlaceAttractions();
                console.log(response);
                showToastPosition('top-right');
            }).catch((e) => {
                console.log(e);
            });
        },
        openUpdateAttractionDialog(data) {
            this.attraction = data;
            console.log(this.attraction);
            openUpdateAttractionDialog();
        },
        async updatePlaceAttraction() {
            console.log(this.attraction);
            let updateAttraction = this.attraction;
            let data = JSON.stringify(this.attraction);
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_update_place_attraction.php', {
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
        async deletePlaceAttraction(item) {
            console.log(item);
            let data = JSON.stringify(item);
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_delete_place_attraction.php', {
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
            sample: null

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