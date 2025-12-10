export class CreateOrderDto {
    owner!: string;
    product!: string;
    quantity_product!: string;
    total!: string;
    time_order?: Date;
    time_exit?: Date;
}
