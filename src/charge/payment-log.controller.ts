import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { GetPaymentLogsUseCase } from './use-cases/get-payment-logs.use-case';

@ApiTags('payment-logs')
@Controller('payment-logs/')
export class PaymentLogController {
  constructor(private readonly getPaymentLogsUseCase: GetPaymentLogsUseCase) {}

  @Get(':charge_id/')
  @ApiOperation({ summary: 'Buscar logs de pagamento por charge_id' })
  @ApiResponse({
    status: 200,
    description: 'Logs de pagamento encontrados',
  })
  getByChargeId(@Param('charge_id') chargeId: string) {
    return this.getPaymentLogsUseCase.execute(chargeId);
  }
}
