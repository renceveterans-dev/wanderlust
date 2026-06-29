app.component('side-navigation', {
    template: '\
        <div class="app-sidebar colored">\
            <div class="sidebar-header">\
                <a class="header-brand" href="index.html">\
                    <div class="logo-img">\
                        <img src="resources/src/img/brand.png" class="header-brand-img" alt="lavalite">\
                    </div>\
                    <span class="text"> Wanderlust</span>\
                </a>\
                <button type="button" class="nav-toggle"><i data-toggle="expanded" class="ik ik-toggle-right toggle-icon"></i></button>\
                <button id="sidebarClose" class="nav-close"><i class="ik ik-x"></i></button>\
            </div>\
                    \
            <div class="sidebar-content">\
                <div class="nav-container">\
                    <nav id="main-menu-navigation" class="navigation-main">\
                        <div class="nav-lavel">Navigation</div>\
                        <div class="nav-item">\
                            <a href="dashboard.html"><i class="ik ik-bar-chart-2"></i><span>Dashboard</span></a>\
                        </div>\
                        <!--<div class="nav-item">\
                            <a href="navbar.html"><i class="ik ik-menu"></i><span>Navigation</span> <span class="badge badge-success">New</span></a>\
                        </div>-->\
                        <div class="nav-item has-sub active open">\
                            <a href="javascript:void(0)"><i class="ik ik-layers"></i><span>Assets</span> <span class="badge badge-danger">150+</span></a>\
                            <div class="submenu-content">\
                                <a href="place-location.html" class="menu-item" :class="isActive(`place-location.html`)">Place Locations</a>\
                                <a href="place-attraction.html" class="menu-item" :class="isActive(`place-attraction.html`)">Attractions</a>\
                                <a href="guest-list.html" class="menu-item" :class="isActive(`guest-list.html`)">Guest Lists</a>\
                            </div>\
                        </div>\
                        <div class="nav-item has-sub active open">\
                            <a href="javascript:void(0)"><i class="ik ik-layers"></i><span>Book</span> <span class="badge badge-danger">150+</span></a>\
                            <div class="submenu-content">\
                                <a v-for="item in bookingNavigationList" :href="item.mainPage" class="menu-item" :class="isActive(item.pages)">{{ item.title }}</a>\
                            </div>\
                        </div>\
                        <div class="nav-item has-sub active open">\
                            <a href="javascript:void(0)"><i class="ik ik-layers"></i><span>Package</span> <span class="badge badge-danger">150+</span></a>\
                            <div class="submenu-content">\
                                <a v-for="item in packageNavigationList" :href="item.mainPage" class="menu-item" :class="isActive(item.pages)">{{ item.title }}</a>\
                            </div>\
                        </div>\
                        <div class="nav-item has-sub active open">\
                            <a href="javascript:void(0)"><i class="ik ik-layers"></i><span>Events</span> <span class="badge badge-danger">150+</span></a>\
                            <div class="submenu-content">\
                                <a href="tour-calendar.html" class="menu-item">Tour Calendar</a>\
                            </div>\
                        </div>\
                        <div class="nav-item has-sub active open">\
                            <a href="javascript:void(0)"><i class="ik ik-layers"></i><span>Reports</span> <span class="badge badge-danger">150+</span></a>\
                            <div class="submenu-content">\
                                <a href="sales-report.html" class="menu-item">Sales Report</a>\
                            </div>\
                        </div>\
                    </nav>\
                </div>\
            </div>\
        </div>\
    ',

    props: {
        placeholder: {
            type: String
        },
        mode: {
            type: String
        }
    },
    data: function() {
        return {
            searchPlacesResults: null,
            location: null,
            showPlacesResults: false,
            packageNavigationList : [
                 {
                    id: 1,
                    title: "Tour Inclusion List",
                    mainPage: "tour-inclusion.html",
                    pages : ["tour-inclusion.html", "view-tour-inclusion.html"]
                },
                {
                    id: 2,
                    title: "Tour Packages",
                    mainPage: "tour-package.html",
                    pages : ["tour-package.html", "view-package.html"]
                },
            ],
            bookingNavigationList: [
                {
                    id: 1,
                    title: "Create Itinerary",
                    mainPage: "create-itinerary.html",
                    pages : ["create-itinerary.html"]
                },
                {
                    id: 1,
                    title: "Create Flight Itinerary",
                    mainPage: "create-flight-itinerary.html",
                    pages : ["create-flight-itinerary.html"]
                },
                {
                    id: 1,
                    title: "Create Vouchers",
                    mainPage: "create-vouchers.html",
                    pages : ["create-vouchers.html"]
                },
                {
                    id: 2,
                    title: "Bookings",
                    mainPage: "bookings.html",
                    pages : ["bookings.html", "view-booking.html"]
                },
                {
                    id: 3,
                    title: "Quotations",
                    mainPage: "tour-quotation.html",
                    pages : ["tour-quotation.html", "view-itinerary.html"]
                },
            ]
        }
    },
    methods: {
        onInput(event) {
            this.location = event.target.value;
            this.$emit('on-type', this.location);
        },
        requestPlaces() {
            axios.defaults.withCredentials = false;
            axios.get(`https://transport.wanderlustphtravel.com/rest/api_location.php?ServiceType=SEARCH_ADDRESS&input=` + this.location, {
                headers: {
                    "Content-Type": "application/json",
                },

                crossdomain: true
            }).then((result) => {
                this.searchPlacesResults = result.data.predictions;
                console.log("result", result);
            }).catch((error) => {
                console.log("Error", error);
            });
        },
        searchPlaces(value) {
            this.showPlacesResults = true;
            this.location = value;
            this.requestPlaces();
            console.log(value);
        },
        selectPlace(value) {
            this.$emit('selected-place', value);
            this.location = value;
            this.showPlacesResults = false;
        },
        getCurrentFilename(){
            var filename = location.pathname.substring(location.pathname.lastIndexOf('/')+1);
            return filename;
        },
        isActive(pages){
            if(pages.includes(this.getCurrentFilename())){
                return 'active';
            }else{
                 return '';
            }
        }
    }
});

