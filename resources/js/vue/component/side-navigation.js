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
                        <div class="nav-item has-sub">\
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


                        /*<div class="nav-lavel">UI Element</div>\
                        <div class="nav-item has-sub">\
                            <a href="#"><i class="ik ik-box"></i><span>Basic</span></a>\
                            <div class="submenu-content">\
                                <a href="ui/alerts.html" class="menu-item">Alerts</a>\
                                <a href="ui/badges.html" class="menu-item">Badges</a>\
                                <a href="ui/buttons.html" class="menu-item">Buttons</a>\
                                <a href="ui/navigation.html" class="menu-item">Navigation</a>\
                            </div>\
                        </div>\
                        <div class="nav-item has-sub">\
                            <a href="#"><i class="ik ik-gitlab"></i><span>Advance</span> <span class="badge badge-success">New</span></a>\
                            <div class="submenu-content">\
                                <a href="ui/modals.html" class="menu-item">Modals</a>\
                                <a href="ui/notifications.html" class="menu-item">Notifications</a>\
                                <a href="ui/carousel.html" class="menu-item">Slider</a>\
                                <a href="ui/range-slider.html" class="menu-item">Range Slider</a>\
                                <a href="ui/rating.html" class="menu-item">Rating</a>\
                            </div>\
                        </div>\
                        <div class="nav-item has-sub">\
                            <a href="#"><i class="ik ik-package"></i><span>Extra</span></a>\
                            <div class="submenu-content">\
                                <a href="ui/session-timeout.html" class="menu-item">Session Timeout</a>\
                            </div>\
                        </div>\
                        <div class="nav-item">\
                            <a href="ui/icons.html"><i class="ik ik-command"></i><span>Icons</span></a>\
                        </div>\
                        <div class="nav-lavel">Forms</div>\
                        <div class="nav-item has-sub">\
                            <a href="#"><i class="ik ik-edit"></i><span>Forms</span></a>\
                            <div class="submenu-content">\
                                <a href="form-components.html" class="menu-item">Components</a>\
                                <a href="form-addon.html" class="menu-item">Add-On</a>\
                                <a href="form-advance.html" class="menu-item">Advance</a>\
                            </div>\
                        </div>\
                        <div class="nav-item">\
                            <a href="form-picker.html"><i class="ik ik-terminal"></i><span>Form Picker</span> <span class="badge badge-success">New</span></a>\
                        </div>\
                        <div class="nav-lavel">Tables</div>\
                        <div class="nav-item">\
                            <a href="table-bootstrap.html"><i class="ik ik-credit-card"></i><span>Bootstrap Table</span></a>\
                        </div>\
                        <div class="nav-item">\
                            <a href="table-datatable.html"><i class="ik ik-inbox"></i><span>Data Table</span></a>\
                        </div>\
                        <div class="nav-lavel">Charts</div>\
                        <div class="nav-item has-sub">\
                            <a href="#"><i class="ik ik-pie-chart"></i><span>Charts</span> <span class="badge badge-success">New</span></a>\
                            <div class="submenu-content">\
                                <a href="charts-chartist.html" class="menu-item">Chartist</a>\
                                <a href="charts-flot.html" class="menu-item">Flot</a>\
                                <a href="charts-knob.html" class="menu-item">Knob</a>\
                                <a href="charts-amcharts.html" class="menu-item">Amcharts</a>\
                            </div>\
                        </div>\
                        <div class="nav-item">\
                            <a href="javascript:void(0)" class="disabled"><i class="ik ik-slash"></i><span>Disabled Menu</span></a>\
                        </div>\
                        <div class="nav-item">\
                            <a href="javascript:void(0)"><i class="ik ik-award"></i><span>Sample Page</span></a>\
                        </div>\
                        <div class="nav-lavel">Support</div>\
                        <div class="nav-item">\
                            <a href="javascript:void(0)"><i class="ik ik-monitor"></i><span>Documentation</span></a>\
                        </div>\
                        <div class="nav-item">\
                            <a href="javascript:void(0)"><i class="ik ik-help-circle"></i><span>Submit Issue</span></a>\
                        </div>\*/