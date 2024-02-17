const { createApp } = Vue

var app = createApp({
    created() {

    },
    mounted() {
        this.initialize();
    },
    methods: {
        initialize() {
            const urlParams = new URLSearchParams(window.location.search);
            this.id = urlParams.get('id');
            this.getAllQuotations();
            this.getTourType();
            this.getTourCategory();
        },
        async getAllQuotations() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_quotation.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                console.log(response.data.data);
                this.quotationList = response.data.data;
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
        viewItinerary(item) {
            window.location.href = "view-itinerary.html?id=" + item.id;
        },
        displayDate(date) {
            return moment(date).format('MMMM DD, YYYY');
        },
        displayShortDate(date) {
            return moment(date).format('MM/DD/YYYY');
        },
        displaySignedFormat(value) {
            return value.toLocaleString("en-US");
        }
    },
    data() {
        return {
            page: "Tour Quotation",
            pageTitle: "Tour Quotation",
            quotationList: [],
            tourCategoryList: [],
            tourTypeList: [],
            id: 0,
        }
    },
    components: {

    }
});



$(document).ready(function() {
    //var select2-container  = document.querySelector('.select2-container');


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