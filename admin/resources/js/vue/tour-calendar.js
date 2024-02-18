
 const { createApp } = Vue

 var app = createApp({
 	created(){
 		this.getTourEventList()
 	},
 	mounted() {
 		
	 },
  	methods: {
  		getTourEventList() {
  			axios('https://tours.wanderlustphtravel.com/admin/rest/api_getall_bookings.php', {
				method: 'GET',
				mode: 'no-cors',
			}).then((response) => {
				console.log(response);
				this.tourEventList = response.data.data;
				this.bookingList = response.data.data;
	            this.selectedItinerary = this.bookingList[0];
    			this.selectedItineraryList = this.convertStringToJson(this.bookingList[0].itineraryList);
				setupCalendar();
			}).catch((e) => {
				console.log(e);
			});
  		},
        generateTourTitle() {
            return this.selectedItinerary.title;
        },
        convertStringToJson(value) {
            return JSON.parse(value.replace("\\", ""));
        },
        getSelectedPackageTitle(){
            return this.selectedItinerary.title;
        },
        getTourTitle(itinerary) {
            let defaultTourTitle = "";
            if (itinerary.tour != "") {
                return itinerary.tour;
            } else {
                itinerary.locations.forEach((location) =>{
                    if (defaultTourTitle == "") {
                        defaultTourTitle = location;
                    } else {
                        defaultTourTitle = defaultTourTitle + " + " + location;
                    }
                });
                return defaultTourTitle;
            }
        },
        diplayHotel(itinerary, hotel, index) {
            if (index != (itinerary.hotelList.length - 1)) {
                return hotel.title + ", ";
            } else {
                return hotel.title;
            }
        },
        previewItinerary(item){
            console.log(item);
            this.selectedItinerary = item;
    		this.selectedItineraryList = this.convertStringToJson(item.itineraryList);
    		 console.log(this.selectedItineraryList);
    		//this.selectedPickUpLocationList = this.convertStringToJson(item.pickUpLocationList);
    		//this.selectedPickUpLocationList = this.convertStringToJson(item.dropOffLocationList);
           	this.selectedItineraryInclusion = this.convertStringToJson(item.itineraryInclusion);
            //this.selectedItineraryAdvanceRateList = this.convertStringToJson(item.itineraryAdvanceRateList);
        },
        getTourDate() {
            return moment(this.selectedItinerary.startDate).format('MMMM D, YYYY') + " - " + moment(this.selectedItinerary.endDate).format('MMMM D, YYYY');
        },
        diplayHotel(itinerary, hotel, index) {
            if (index != (itinerary.hotelList.length - 1)) {
                return hotel.title + ", ";
            } else {
                return hotel.title;
            }
        },
        getNumberOfGuests() {
            return Number(this.selectedItinerary.guestCount) > 1 ? this.selectedItinerary.guestCount + " guests" : this.selectedItinerary.guestCoun + " guest";
        },
        isItineraryNextLine(activityList, index){
            let isNextLine = false;
            if(index < activityList.length-1){
                let current = activityList[index];
                let next  = activityList[index+1];
                if(current.label == "activity" && next.label != "activity"){
                    isNextLine = true;  
                }
            }
            return isNextLine;
        },
        viewBooking() {
            let params = ['id=' + this.selectedItinerary.id, 'title=' + this.selectedItinerary.title].join('&');
            let base = window.location.origin;
            let pathname = window.location.pathname.replace("tour-calendar", "view-booking");
            console.log(base + pathname + '?' + params);
            window.open(base + pathname + '?' + params);
        },
	},
    data() {
      	return {
      	    page : "Tour Calendar",
      		pageTitle: "Tour Calendar",
      		tourEventList: [],
      		bookingList : [],
      		itineraryInclusion: [],
            selectedItinerary: {},
            selectedItineraryList: [],
            selectedPickUpLocationList: [],
            selectedDropOffLocationList: [],
            selectedItineraryInclusion: [],
            selectedItineraryAdvanceRateList: [],
      	}
    },
    components: {
	
	}
  });


 function getAllEvents(data){
 	let events = [];
 	//new Date(r, n, i, 12, 0),

 	data.forEach((item) =>{
 		let event = {};
 		event = item;
 		event.title = item.title;
       	event.start = moment(item.startDate).format("YYYY-MM-DD HH:mm:ss");
       	event.end = moment(item.endDate).add('days', 1).format("YYYY-MM-DD HH:mm:ss");
      	event.allDay = true;
        event.className = item.backgroundColor;
		events.push(event);
	});

	console.log(events);

	return events;
 }



 function setupCalendar(){

 	var tourEvents = app._instance.data.tourEventList;

	$(document).ready(function(t, e, i) {
	    function t(t) {
	        t.each(function() {
	            var t = {
	                title: $.trim($(this).text())
	            };
	            $(this).data("eventObject", t), $(this).draggable({
	                zIndex: 1070,
	                revert: !0,
	                revertDuration: 0
	            })
	        })
	    }
	    t($("#external-events div.external-event"));

	    var e = new Date(new Date().toLocaleString('en', {timeZone: 'Asia/Manila'})),
	        i = e.getDate(),
	        n = e.getMonth(),
	        r = e.getFullYear();
	     $("#calendar").fullCalendar({
	        header: {
	            left: "prev,next today",
	            center: "title",
	            right: "month,agendaWeek,agendaDay"
	        },
	        buttonText: {
	            today: "today",
	            month: "month",
	            week: "week",
	            day: "day"
	        },
	        events: getAllEvents(tourEvents),
	        editable: !0,
	        selectable: !0,
	        droppable: !0,
	        drop: function(t, e) {
	            var i = $(this).data("eventObject"),
	                n = $.extend({}, i);
	            n.start = t, n.allDay = e, n.backgroundColor = $(this).css("background-color"), n.borderColor = $(this).css("border-color"), $("#calendar").fullCalendar("renderEvent", n, !0), $("#drop-remove").is(":checked") && $(this).remove()
	        },
	        eventClick: function(calEvent, jsEvent, view) {
	        	var App = app._instance;
	            var $this = this;

	            App.ctx.previewItinerary(calEvent);
                $("#titlePreview").html(calEvent.title);
	            openPreviewBookingDialog();


	            let content = '<h6>TOUR: '+ calEvent.description + ' <button type="button" class="btn float-right" data-clipboard-target="itinerary-summary" @click="copyItineraryToClipboard()"><i class="ik ik-copy"></i></button></h6>';
                content += '<h6>DATE: ' + App.ctx.getTourDate() + '</h6>';
                content += '<h6>GUESTS: '+ App.ctx.getNumberOfGuests() +' </h6>';
                content += '<br>';
                content += '<h6>ITINERARY</h6>';

                App.data.selectedItineraryList.forEach((itinerary) =>{
	                content += '<div>';
	                content += '<p>'+itinerary.day + ': '+ App.ctx.getTourTitle(itinerary)+' | '+ itinerary.date + '</span></p>';
	                content += '<ul class="itinerary-list-group">';

	                itinerary.pickUpLocationList.forEach((pickup) =>{

		                content += '<li>';
		                content += '<span>' + pickup.title + '</span>';
		                content += '</li>';

		            });

	                content += '</ul>';

	                content += '<ul class="itinerary-list-group">';
	                itinerary.activityList.forEach((activity, index) =>{

		                content += '<li>';
		                content += '<span>';
		                if(activity.label == 'activity'){
		                	 content += '<span>ᴥ </span>';
		                }
		               
	               		content += '<span>'+ activity.title +'';

	               		if( App.ctx.isItineraryNextLine(itinerary.activityList,index)){
		                	 content += '<p></p>';
		                }

		                content += '</span></span>';
		                content += '</li>';

		            });
		            content += '</ul>';

	                content += '<ul class="itinerary-list-group">';
	                itinerary.dropOffLocationList.forEach((dropoff) =>{

		                content += '<li>';
		                content += '<span>'+  dropoff.title +'</span>';
		                content += '</li>';

		            });
		            content += '</ul>';

	                content += '<ul class="itinerary-list-group">';
	                itinerary.noteItemList.forEach((notes) =>{

		                content += '<li>';
		                content += '<i>Note: <span> ' +  notes + '</span></i>';
		                content += '</li>';

		            });
		            content += '</ul>';

		            if(itinerary.hotelList.length > 0){
		                content += '<ul class="itinerary-list-group">';
		                content += '<li> Hotel: ';
		               	itinerary.hotelList.forEach((hotel, index) =>{

			                content += '<span><i>' + App.ctx.diplayHotel(itinerary, hotel, index) + '</i></span>';

			            });
    	                content += '</li>';
		            }

	                content += '</ul>';
	                content += '</div>';

            	});

                content += '<br>';
                content += '<h6>INCLUSION</h6>';
                content += '<div>';
                content += ' <ul class="itinerary-list-group">';

                App.data.selectedItineraryInclusion.forEach((inclusion) =>{

	                content += '<li>';
	                content += '<span>✅ '+  inclusion.title + '</span>';
	                content += ' </li>';
	            });

                content += ' </ul>';
                content += '</div>';

	           	$('#itineraryPreview').html(content);
	        },

	        select: function(start, end, allDay) {
	            var $this = this;
	            $("#addEvent").modal({
	                backdrop: 'static'
	            });
	            $("#eventStarts").datetimepicker("date", start)
	            var form = $("#addEventForm");
	            $("#addEvent").find('.delete-event').hide().end().find('.save-event').show().end().find('.save-event').unbind('click').click(function() {
	                form.submit();
	            });

	            $("#addEvent").find('form').on('submit', function() {
	                var title = form.find("#eventName").val();
	                var start = form.find("#tourStarts").val();
	                var end = form.find("#tourEnd").val();
	                var categoryClass = form.find("#addColor [type=radio]:checked").data("color");
	                if (title !== null && title.length != 0) {
	                    $("#calendar").fullCalendar('renderEvent', {
	                        title: title,
	                        start: start,
	                        end: end,
	                        allDay: false,
	                        className: categoryClass
	                    }, true);
	                    $("#addEvent").modal('hide');
	                } else {
	                    alert('You have to give a title to your event');
	                }
	                return false;
	            });
	            $("#calendar").fullCalendar('unselect');

	        }
	    });
	    var a = "#3c8dbc";
	    $("#color-chooser-btn");
	    $("#color-chooser > li > a").on("click", function(t) {
	        t.preventDefault(), a = $(this).css("color"), $("#add-new-event").css({
	            "background-color": a,
	            "border-color": a
	        })
	    }), $("#add-new-event").on("click", function(e) {
	        e.preventDefault();
	        var i = $("#new-event").val();
	        if (0 != i.length) {
	            var n = $("<div />");
	            n.css({
	                "background-color": a,
	                "border-color": a,
	                color: "#fff"
	            }).addClass("external-event"), n.html(i), $("#external-events").prepend(n), t(n), $("#new-event").val("")
	        }
	    });


	    $("#viewBooking").click(function(){
		  var App = app._instance;
		  App.ctx.viewBooking();
		});

	})

 }

function convertTZ(date, tzString) {
    return new Date((typeof date === "string" ? new Date(date) : date).toLocaleString("en-US", {timeZone: tzString}));   
}

function closePreviewBookingDialog(){
    $('#previewBookingDialog').modal('hide');
}

function openPreviewBookingDialog(){
    $('#previewBookingDialog').modal('show');
}
