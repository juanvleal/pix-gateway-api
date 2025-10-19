import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { CreateChargeUseCase } from './use-cases/create-charge.use-case';
import { CreateChargeDto } from './dto/create-charge.dto';
import { Charge } from './entities/charge.entity';
import { FindOneChargeUseCase } from './use-cases/findOne-charge.use-case';
import { SimulatePaymentUseCase } from './use-cases/simulate-payment.use-case';
import { SimulatePaymentDto } from './dto/simulate-payment.dto';

@ApiTags('charges')
@Controller('charges/')
export class ChargeController {
  constructor(
    private readonly createChargeUseCase: CreateChargeUseCase,
    private readonly findOneChargeUseCase: FindOneChargeUseCase,
    private readonly simulatePaymentUseCase: SimulatePaymentUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Criar nova cobrança' })
  @ApiResponse({ status: 201, description: 'Cobrança criada com sucesso' })
  create(@Body() createChargeDto: CreateChargeDto): Promise<Charge> {
    return this.createChargeUseCase.execute(createChargeDto);
  }

  @Get(':id/')
  @ApiOperation({ summary: 'Buscar cobrança por ID' })
  @ApiResponse({ status: 200, description: 'Cobrança encontrada' })
  @ApiResponse({ status: 404, description: 'Cobrança não encontrada' })
  findOne(@Param('id') id: string) {
    return this.findOneChargeUseCase.execute(id);
  }

  @Post('simulate-payment/')
  @ApiOperation({ summary: 'Simular notificação de pagamento' })
  @ApiBody({ type: SimulatePaymentDto })
  @ApiResponse({
    status: 200,
    description: 'Mensagem de pagamento enviada para a fila com sucesso',
  })
  @ApiResponse({ status: 404, description: 'Cobrança não encontrada' })
  simulatePayment(@Body() simulatePaymentDto: SimulatePaymentDto) {
    return this.simulatePaymentUseCase.execute(simulatePaymentDto);
  }
}
