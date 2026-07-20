const { createApp } = Vue

var app = createApp({
    created() {

    },
    mounted() {
        this.initiliaze();
        window.addEventListener('beforeunload', evt => {
            evt.preventDefault();
            evt.returnValue = true
        });
    },
    methods: {
        generateDocument(){
            generateDocument();
        },
        printDocument(){
            
        }

    },
    data() {
        return {
            tourId: null,
            page: "Create Vouchers",
            pageTitle: "Create Vouchers",
            ticketsPerPage: 3,
            seller: "WANDERLUSTPH-QUEPATTA",
            prefix: "TO",
            validUntil: '2027-06-30',
        }
    },
    components: {

    }
});

var App = app._instance;

function getGuestCount() {
    var App = app._instance;
    return App.ctx.getGuestCount();
}

function copyItineraryToClipboard() {
    let html = document.getElementById("itinerary-summary");
    const clipboardItem = new ClipboardItem({
        "text/plain": new Blob(
            [html.innerText], { type: "text/plain" }
        ),
        "text/html": new Blob(
            [html.outerHTML], { type: "text/html" }
        ),
    });

    navigator.clipboard.write([clipboardItem]);
}