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
                this.bookingList = response.data.data;
                this.filteredBookingList = this.bookingList;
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
        onFilterChange(){
            if(this.filterParam){
                console.log(this.filterParam);
                switch(this.filterParam){
                    case 0:
                        this.filteredBookingList =  this.bookingList;
                        break;
                     case 1: 
                        this.filteredBookingList = this.bookingList.filter(booking => {
                          // Filter out dates in the past or falsey values
                            return moment(booking.startDate).isAfter(new Date());
                        });
                        this.filteredBookingList =  this.filteredBookingList.sort(function compare(a, b) {
                          var dateA = new Date(a.startDate);
                          var dateB = new Date(b.startDate);
                          //return dateA - dateB;
                          return dateA - dateB;
                        });
                         break;
                    case 2:
                        this.filteredBookingList =  this.bookingList.sort(function compare(a, b) {
                          var dateA = new Date(a.startDate);
                          var dateB = new Date(b.startDate);
                          //return dateA - dateB;
                          return dateB - dateA;
                        });
                        break;
                    case 3:
                        this.filteredBookingList =  this.bookingList.sort(function compare(a, b) {
                          var dateA = new Date(a.created);
                          var dateB = new Date(b.created);
                          //return dateA - dateB;
                          return dateB - dateA;
                        });
                         break;
                    case 4:
                        this.filteredBookingList =  this.bookingList.sort(function compare(a, b) {
                          var dateA = new Date(a.modified);
                          var dateB = new Date(b.modified);
                          //return dateA - dateB;
                          return dateB - dateA;
                        });
                         break;
                    case 5:
                        this.filteredBookingList = this.bookingList.filter(booking => {
                          // Filter out dates in the past or falsey values
                            return moment(booking.startDate).isBefore(new Date());
                        });
                         break;
                }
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
            filterParam: null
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