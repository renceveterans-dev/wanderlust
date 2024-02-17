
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
				setupCalendar();
			}).catch((e) => {
				console.log(e);
			});

			
  		}
	},
    data() {
      	return {
      	    page : "Tour Calendar",
      		pageTitle: "Tour Calendar",
      		tourEventList: []
      	}
    },
    components: {
	
	}
  });


 function getAllEvents(data){
 	let events = [];
 	//new Date(r, n, i, 12, 0),

 	data.forEach((item) =>{
 		let event = [];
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
	            var $this = this;
	            $("#editEname").val(calEvent.title)
	            $("#editStarts").datetimepicker("date", calEvent.start._d)
	            $("#editEvent").modal({
	                backdrop: 'static'
	            });
	            $("#editEvent").find('.delete-event').show().end().find('.delete-event').unbind('click').click(function() {
	                $("#calendar").fullCalendar('removeEvents', function(ev) {
	                    return (ev._id == calEvent._id);
	                });
	                $("#editEvent").modal('hide');
	            });
	            $("#editEvent").find('form').on('submit', function() {
	                calEvent.title = $("#editEname").val();
	                calEvent.start = new Date($("#editStarts").data("datetimepicker").date())
	                $("#calendar").fullCalendar('updateEvent', calEvent);
	                $("#editEvent").modal('hide');
	                return false;
	            });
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

	})

 }

function convertTZ(date, tzString) {
    return new Date((typeof date === "string" ? new Date(date) : date).toLocaleString("en-US", {timeZone: tzString}));   
}

