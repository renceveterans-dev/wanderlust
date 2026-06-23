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

            this.getAllQuotations();
            this.getTourType();
            this.getTourCategory();
        },
        async getAllQuotations() {
            // Replaced manual query string concatenation with apiAgent configuration object
            await apiAgent.get('api_getall_quotation.php', {
                params: {
                    page: this.currentPage,
                    limit: this.limit,
                    search: this.searchKeyword
                }
            }).then((response) => {
                if (response.data && response.data.data) {
                    console.log(response.data.data);
                    this.quotationList = response.data.data;
                    // Safe fallback check to prevent crashes if pagination data isn't returned
                    this.totalPages = response.data.pagination ? response.data.pagination.total_pages : 1;
                    this.filteredQuotationList = response.data.data;
                }
                this.isTableLoaded = true;
            }).catch((e) => {
                console.error("Quotations Fetch Error: ", e);
                this.isTableLoaded = true; // Stop the table loader spinner even on failure
            });
        },
        nextPage() {
            if (this.currentPage < this.totalPages) {
                this.currentPage++;
                this.getAllQuotations();
            }
        },
        previousPage() {
            if (this.currentPage > 1) {
                this.currentPage--;
                this.getAllQuotations();
            }
        },
        searchBookings() {
            // reset to first page when searching
            this.currentPage = 1;
            this.getAllQuotations();
        },
        clearSearch() {
            this.searchKeyword = '';
            this.currentPage = 1;
            this.getAllQuotations();

        },
        async getTourType() {
            // Replaced raw axios with your reusable instance mapping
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

        async deleteQuotation(item) {
            console.log(item);
            if (confirm("Are you sure? You want to delete this quotation?") === true) {
                
                // apiAgent.post cleanly handles the raw item object without needing JSON.stringify()
                await apiAgent.post('api_delete_quotation.php', item)
                .then((response) => {
                    showToastPosition('top-right');
                    // closeUpdateAttractionDialog();
                    this.getAllQuotations();
                }).catch((e) => {
                    console.error("Delete Quotation Error: ", e);
                });
            } 
        },
        /*onTourTypeChange(item) {
            console.log(item);
            this.filteredQuotationList = this.quotationList.filter(tour => {
                if(this.tourTypeId && this.tourCategoryId){
                    return tour.tourTypeId == this.tourTypeId && tour.tourCategoryId == this.tourCategoryId;
                }else{
                    return tour.tourTypeId == this.tourTypeId;
                }
            });
        },*/
        onTourCategoryChange(item) {
            //console.log(item);
            this.filteredQuotationList = this.quotationList.filter(tour => {
                return tour.tourCategoryId == this.tourCategoryId+"";
            });
        },
        onSearch(event){
            let searchParam = event.target.value;
            this.filteredQuotationList = this.quotationList.filter(tour => {
                if(searchParam != ''){
                    return tour.title.includes(searchParam);
                }else{
                    return true;
                }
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
            let params = ['id=' + item.id, 'title=' + item.title].join('&');
            let base = window.location.origin;
            let pathname = window.location.pathname.replace("tour-quotation", "view-itinerary");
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
            filteredQuotationList: [],
            tourCategoryList: [],
            tourTypeList: [],
            tourCategoryId: null,
            tourTypeId: null,
            id: 0,
            isTableLoaded: false,
            currentPage: 1,
            limit: 10,
            totalPages: 0,
            searchKeyword:'',
        }
    },
    components: {

    }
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