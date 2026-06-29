const { createApp } = Vue

var app = createApp({
    created() {
        
       
    },
    mounted() {

        // pagination defaults
        this.currentPage = 1;
        this.limit = 10;
        this.totalPages = 0;

        this.getTourInclusionList();
    },
    methods: {
        async getTourInclusionList() {
            this.isTableLoaded = false;
            
            // Using apiAgent.get with a clean params configuration object
            await apiAgent.get('api_getall_tour_inclusion.php', {
                params: {
                    page: this.currentPage,
                    limit: this.limit,
                    tourTypeId: this.tourTypeId,
                    tourCategoryId: this.tourCategoryId,
                    search: this.searchKeyword
                }
            }).then((response) => {
                if (response.data && response.data.data) {
                    this.tourInclusionList = response.data.data;
                    this.filteredTourInclusionList = this.tourInclusionList;

                    // Safe fallback check to prevent crashes if pagination object is missing
                    this.totalPages = response.data.pagination ? response.data.pagination.total_pages : 1;

                    console.log(this.tourInclusionList);
                }
                this.isTableLoaded = true;
            }).catch((e) => {
                console.error("Tour Inclusion Fetch Error: ", e);
                this.isTableLoaded = true; // Stop the table loader spinner even on failure
            });
        },
        nextPage() {
            if (this.currentPage < this.totalPages) {
                this.currentPage++;
                this.getTourInclusionList();
            }
        },
        previousPage() {
            if (this.currentPage > 1) {
                this.currentPage--;
                this.getTourInclusionList();
            }
        },
        // searchBookings() {
        //     // reset to first page when searching
        //     this.currentPage = 1;
        //     this.getAllBookings();
        // },
    },
    data() {
        return {
            page: "Tour Inclusion",
            pageTitle: "Tour Inclusion",
            tourInclusionList: [],
            
            currentPage: 1,
            limit:  10,
            totalPages: 0,
            searchKeyword: '',
        }
    },
    components: {

    }
});

