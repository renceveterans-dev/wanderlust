app.component('ticket-voucher-generator', {
    template: `
        <div>
            <div class="controls">
                <div>
                    <label>Start Number</label>
                    <input type="number" v-model.number="startNumber">
                </div>

                <div>
                    <label>Total Tickets</label>
                    <input type="number" v-model.number="quantity">
                </div>

                <div>
                    <label>Tickets Per Page</label>
                    <select v-model.number="ticketsPerPage">
                        <option :value="3">3 Tickets Per Page</option>
                    </select>
                </div>

                <div>
                    <label>Prefix</label>
                    <input type="text" v-model="prefix">
                </div>

                <div>
                    <label>Seller Name</label>
                    <input type="text" v-model="seller">
                </div>

                <div>
                    <label>Valid Until</label>
                    <input type="date" v-model="validUntil">
                </div>

                <div>
                    <label>Watermark Text</label>
                    <input type="text" v-model="watermarkText">
                </div>

                <div style="display: flex; gap: 8px; align-items: end;">
                    <button class="btn-primary" type="button">Active</button>
                    <button class="btn-print" @click="printDocument" type="button">Print</button>
                </div>
            </div>

            <div id="document" class="document">
                <section 
                    v-for="(pageTickets, pageIndex) in pages" 
                    :key="pageIndex" 
                    class="page"
                >
                    <div class="watermark">{{ watermarkText }}</div>
                    
                    <div class="voucher-list">
                        <div 
                            v-for="ticket in pageTickets" 
                            :key="ticket.controlNo" 
                            class="voucher"
                        >
                            <div class="voucher-image"></div>

                            <div class="voucher-stub">
                                <div class="qr">
                                    <span 
                                        v-for="cell in ticket.qrCells" 
                                        :key="cell.id"
                                        :class="{ 'empty': !cell.fill }"
                                    ></span>
                                </div>

                                <div class="rotated-ticket-info">
                                    <div class="ticket-meta">
                                        <div class="control-label">CONTROL NO:</div>
                                        <div class="control-number">{{ ticket.controlNo }}</div>
                                        <div><strong>SELLER:</strong> {{ seller }}</div>
                                        <div><strong>EXPIRY:</strong> {{ validUntil }}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    `,

    props: {
        guestCount: {
            type: Number
        },
    },
    methods: {

    },
    data: function() {
        // Exposing features to the multi-line template scope context wrapper
        return {
            startNumber : 0,
            quantity : 0,
            ticketsPerPage: 3,
            prefix: "TO",
            seller: "WANDERLUSTPH-QUEPATTA",
            validUntil: "",
            watermarkText: "MOTHERS WONDERLAND",
            pages: 0,
            printDocument: false
        };
    }
});