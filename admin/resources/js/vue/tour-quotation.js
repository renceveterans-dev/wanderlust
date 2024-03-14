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
                this.filteredQuotationList = response.data.data;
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
        async deleteQuotation(item) {
            console.log(item);
            if (confirm("Are you sure? You want to delete this quotation?") == true) {
                let data = JSON.stringify(item);
                await axios('https://tours.wanderlustphtravel.com/admin/rest/api_delete_quotation.php', {
                    method: 'POST',
                    mode: 'no-cors',
                    data: data
                }).then((response) => {
                    showToastPosition('top-right');
                    //closeUpdateAttractionDialog();
                    this.getAllQuotations();
                    
                }).catch((e) => {
                    console.log(e);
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
            isTableLoaded: false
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