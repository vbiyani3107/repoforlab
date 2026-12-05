import { Record } from '@servicenow/sdk/core'

/** Seed record for the sample table. */
Record({
    table: 'x_vbiyani3107_lab_sample',
    $id: Now.ID['x_vbiyani3107_lab_sample_initial_record'],
    data: {
        name: 'Fluent app is ready',
        quantity: 1,
    },
})
