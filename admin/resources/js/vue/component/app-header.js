app.component('app-header', {
    template: '\
        <header class="header-top" header-theme="light">\
            <div class="container-fluid">\
                <div class="d-flex justify-content-between">\
                    <div class="top-menu d-flex align-items-center">\
                        <button type="button" class="btn-icon mobile-nav-toggle d-lg-none"><span></span></button>\
                        <div class="header-search">\
                            <div class="input-group">\
                                <span class="input-group-addon search-close"><i class="ik ik-x"></i></span>\
                                <input type="text" class="form-control">\
                                <span class="input-group-addon search-btn"><i class="ik ik-search"></i></span>\
                            </div>\
                        </div>\
                        <button type="button" id="navbar-fullscreen" class="nav-link"><i class="ik ik-maximize"></i></button>\
                    </div>\
                    <div class="top-menu d-flex">\
                    </div>\
                    <div class="top-menu d-flex align-items-center">\
                        <h6 class="header-subtitle"></h6>\
                        <div class="dropdown">\
                            <a class="nav-link dropdown-toggle" href="#" id="notiDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><i class="ik ik-bell"></i><span class="badge bg-danger">3</span></a>\
                            <div class="dropdown-menu dropdown-menu-right notification-dropdown" aria-labelledby="notiDropdown">\
                                <h4 class="header">Notifications</h4>\
                                <div class="notifications-wrap">\
                                    <a href="#" class="media">\
                                        <span class="d-flex">\
                                            <i class="ik ik-check"></i> \
                                        </span>\
                                        <span class="media-body">\
                                            <span class="heading-font-family media-heading">Invitation accepted</span> \
                                            <span class="media-content">Your have been Invited ...</span>\
                                        </span>\
                                    </a>\
                                    <a href="#" class="media">\
                                        <span class="d-flex">\
                                            <img src="resources/img/users/1.jpg" class="rounded-circle" alt="">\
                                        </span>\
                                        <span class="media-body">\
                                            <span class="heading-font-family media-heading">Steve Smith</span> \
                                            <span class="media-content">I slowly updated projects</span>\
                                        </span>\
                                    </a>\
                                    <a href="#" class="media">\
                                        <span class="d-flex">\
                                            <i class="ik ik-calendar"></i>\
                                        </span>\
                                        <span class="media-body">\
                                            <span class="heading-font-family media-heading">To Do</span> \
                                            <span class="media-content">Meeting with Nathan on Friday 8 AM ...</span>\
                                        </span>\
                                    </a>\
                                </div>\
                                <div class="footer"><a href="javascript:void(0);">See all activity</a></div>\
                            </div>\
                        </div>\
                        <button type="button" class="nav-link ml-10 right-sidebar-toggle"><i class="ik ik-layers"></i></button>\
                        <div class="dropdown">\
                            <a class="nav-link dropdown-toggle" href="#" id="menuDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><i class="ik ik-plus"></i></a>\
                            <div class="dropdown-menu dropdown-menu-right menu-grid" aria-labelledby="menuDropdown">\
                                <a class="dropdown-item" href="#" data-toggle="tooltip" data-placement="top" title="Dashboard"><i class="ik ik-bar-chart-2"></i></a>\
                                <a class="dropdown-item" href="#" data-toggle="tooltip" data-placement="top" title="Message"><i class="ik ik-mail"></i></a>\
                                <a class="dropdown-item" href="#" data-toggle="tooltip" data-placement="top" title="Accounts"><i class="ik ik-users"></i></a>\
                                <a class="dropdown-item" href="#" data-toggle="tooltip" data-placement="top" title="Sales"><i class="ik ik-shopping-cart"></i></a>\
                                <a class="dropdown-item" href="#" data-toggle="tooltip" data-placement="top" title="Purchase"><i class="ik ik-briefcase"></i></a>\
                                <a class="dropdown-item" href="#" data-toggle="tooltip" data-placement="top" title="Pages"><i class="ik ik-clipboard"></i></a>\
                                <a class="dropdown-item" href="#" data-toggle="tooltip" data-placement="top" title="Chats"><i class="ik ik-message-square"></i></a>\
                                <a class="dropdown-item" href="#" data-toggle="tooltip" data-placement="top" title="Contacts"><i class="ik ik-map-pin"></i></a>\
                                <a class="dropdown-item" href="#" data-toggle="tooltip" data-placement="top" title="Blocks"><i class="ik ik-inbox"></i></a>\
                                <a class="dropdown-item" href="#" data-toggle="tooltip" data-placement="top" title="Events"><i class="ik ik-calendar"></i></a>\
                                <a class="dropdown-item" href="#" data-toggle="tooltip" data-placement="top" title="Notifications"><i class="ik ik-bell"></i></a>\
                                <a class="dropdown-item" href="#" data-toggle="tooltip" data-placement="top" title="More"><i class="ik ik-more-horizontal"></i></a>\
                            </div>\
                        </div>\
                        <button type="button" class="nav-link ml-10" id="apps_modal_btn" data-toggle="modal" data-target="#appsModal"><i class="ik ik-grid"></i></button>\
                        <div class="dropdown">\
                            <a class="dropdown-toggle" href="#" id="userDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><img class="avatar" src="resources/img/user.png" alt=""></a>\
                            <div class="dropdown-menu dropdown-menu-right" aria-labelledby="userDropdown">\
                                <!-- <a class="dropdown-item" href="profile.html"><i class="ik ik-user dropdown-icon"></i> Profile</a>\
                                <a class="dropdown-item" href="#"><i class="ik ik-settings dropdown-icon"></i> Settings</a>\
                                <a class="dropdown-item" href="#"><span class="float-right"><span class="badge badge-primary">6</span></span><i class="ik ik-mail dropdown-icon"></i> Inbox</a>\
                                <a class="dropdown-item" href="#"><i class="ik ik-navigation dropdown-icon"></i> Message</a>--!>\
                                <a class="dropdown-item" href="login.html"><i class="ik ik-power dropdown-icon"></i> Logout</a>\
                            </div>\
                        </div>\
                    </div>\
                </div>\
            </div>\
        </header>\
        <div>\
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
        }
    }
});

window.addEventListener("beforeunload", (event) => {
  // on the navigation type checking refresh or close tab/browser for logout
  console.log("performance.navigation.type " + performance.navigation.type);

  if (performance.navigation.type != 1) {
     openSaveChangesDialog();
  }
  return false;
});