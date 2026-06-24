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

            // pagination defaults
            this.currentPage = 1;
            this.limit = 10;
            this.totalPages = 0;

            this.getTourCategory();
            this.getAllBookings();
        },
        async getAllBookings() {
            // Replaced axios.get("rest/...") with apiAgent.get("...")
            await apiAgent.get("api_getall_bookings.php", {
                params: {
                    page: this.currentPage,
                    limit: this.limit,
                    search: this.searchKeyword,
                    tourCategoryId: this.tourCategoryId || 0,
                    filterId: this.filterParam || 0
                }
            }).then((response) => {
                // Safe check to prevent errors if response structure changes
                if (response.data && response.data.data) {
                    this.bookingList = response.data.data;
                    this.totalPages = response.data.pagination ? response.data.pagination.total_pages : 1;
                    this.filteredBookingList = this.bookingList;
                }
                this.isTableLoaded = true;
            }).catch((e) => {
                console.error("Booking Fetch Error: ", e);
                this.isTableLoaded = true; // Ensure loader stops even on failure
            });
        },
        nextPage() {
            if (this.currentPage < this.totalPages) {
                this.currentPage++;
                this.getAllBookings();
            }
        },
        previousPage() {
            if (this.currentPage > 1) {
                this.currentPage--;
                this.getAllBookings();
            }
        },
        searchBookings() {
            // reset to first page when searching
            this.currentPage = 1;
            this.getAllBookings();
        },
        clearSearch() {
            this.searchKeyword = '';
            this.currentPage = 1;
            this.getAllBookings();

        },
        async getTourCategory() {
            await apiAgent.get('api_getall_tour_category.php', {
                method: 'GET',
                mode: 'no-cors',
            }).then((response) => {
                this.tourCategoryList = response.data.data;
            }).catch((e) => {
                console.log(e);
            });
        },
        onTourCategoryrChange(){
            this.currentPage = 1;
            this.getAllBookings();
        },
        onFilterChange(){
            if(this.filterParam){
                console.log(this.filterParam);
                this.currentPage = 1;
                this.getAllBookings();
            }
        },
        onSearch(event){
            console.log(this.searchParam);
            this.filteredBookingList = this.bookingList.filter(
                booking => booking.title.includes(this.searchParam) || booking.guestName.includes(this.searchParam)
            );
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
                await axios(
                    'rest/api_delete_booking.php',
                     {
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
            let pathname = window.location.pathname;

            // Check if the item belongs to the flight category
            if (item.tourCategoryId == 24) {
                pathname = pathname.replace("bookings", "view-flight-booking");
            } else {
                pathname = pathname.replace("bookings", "view-booking");
            }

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
            bookingList: [],
            filteredBookingList: [],
            tourCategoryList: [],
            id: 0,
            isTableLoaded: false,
            searchParam: '',
            filterList: [
                {   
                    id: 0,
                    name: 'All'
                },
                {   
                    id: 1,
                    name: 'Upcoming Tour'
                },
                {   
                    id: 2,
                    name: 'Date of Tour'
                },
                {   
                    id: 3,
                    name: 'Date booked'
                },
                {
                    id: 4,
                    name: 'Date modified'
                },
                {
                    id: 4,
                    name: 'Past Booking'
                },
            ],
            filterParam: null,
            currentPage: 1,
            limit: 10,
            totalPages: 0,
            searchKeyword:'',
            currentPage: 1,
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