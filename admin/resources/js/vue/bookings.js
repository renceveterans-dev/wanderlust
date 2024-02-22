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
            this.getTourCategory();
            this.getAllBookings();
        },
        async getAllBookings() {
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_bookings.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                console.log(response.data.data);
                this.quotationList = response.data.data;
                this.isTableLoaded = true;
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
        async deleteBooking(item) {
            console.log(item);
            if (confirm("Are you sure? You want to delete this quotation?") == true) {

                let data = JSON.stringify(item);
                await axios('https://tours.wanderlustphtravel.com/admin/rest/api_delete_booking.php', {
                    method: 'POST',
                    mode: 'no-cors',
                    data: data
                }).then((response) => {
                    closeUpdateAttractionDialog();
                    this.getAllBookings();
                    showToastPosition('top-right');
                }).catch((e) => {
                    console.log(e);
                });
            } 
        },
        viewItinerary(item) {
            let params = ['id=' + item.id, 'title=' + item.title].join('&');
            let base = window.location.origin;
            let pathname = window.location.pathname.replace("bookings", "view-booking");
            console.log(base + pathname + '?' + params);
            window.open(base + pathname + '?' + params);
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
            id: 0,
            isTableLoaded: false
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