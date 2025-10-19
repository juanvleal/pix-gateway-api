import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ collection: 'payment_logs', timestamps: true })
export class PaymentLog extends Document {
  @Prop({ required: true })
  charge_id: string;

  @Prop({ required: true, type: Date, default: Date.now })
  received_at: Date;

  @Prop({ required: true })
  previous_status: string;

  @Prop({ required: true })
  new_status: string;
}

export const PaymentLogSchema = SchemaFactory.createForClass(PaymentLog);
