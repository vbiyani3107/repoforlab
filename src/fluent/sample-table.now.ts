import { DateTimeColumn, IntegerColumn, StringColumn, Table } from '@servicenow/sdk/core'

/** A simple table to verify the Fluent app scaffold. */
export const x_vbiyani3107_lab_sample = Table({
    name: 'x_vbiyani3107_lab_sample',
    label: 'Repo for Lab Sample',
    schema: {
        name: StringColumn({ label: 'Name', mandatory: true }),
        quantity: IntegerColumn({ label: 'Quantity', mandatory: true }),
        created_at: DateTimeColumn({ label: 'Created At' }),
    },
})
