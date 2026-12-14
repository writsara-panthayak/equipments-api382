import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { EquipmentsService } from './equipments.service.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
const MAX_LIMIT = 50;
const TYPES = ['camera', 'laptop', 'sensor', 'projector'];
const STATUSES = ['available', 'borrowed', 'repair'];

function isInt(v: unknown): v is number {
  return typeof v === 'number' && Number.isInteger(v);
}

// ตรวจข้อมูลตอนสร้าง (ต้องครบทุกเขต) หรือตอนแก้ (ตรวจเฉพาะเขตที่ส่งมา)
function validate(dto: any, partial: boolean) {
  const errors: string[] = [];
  const has = (k: string) => dto[k] !== undefined;

  if (!dto || typeof dto !== 'object') {
    throw new BadRequestException('ต้องส่ง body เป็น JSON');
  }
  if (partial && Object.keys(dto).length === 0) {
    throw new BadRequestException('ต้องส่งอย่างน้อยหนึ่งเขตข้อมูล');
  }

  if (!partial || has('name')) {
    if (typeof dto.name !== 'string' || dto.name.length < 1 || dto.name.length > 120)
      errors.push('name ต้องเป็นข้อความยาว 1 ถึง 120 อักขระ');
  }
  if (!partial || has('type')) {
    if (!TYPES.includes(dto.type))
      errors.push(`type ต้องเป็นหนึ่งใน ${TYPES.join(', ')}`);
  }
  if (!partial || has('status')) {
    if (!STATUSES.includes(dto.status))
      errors.push(`status ต้องเป็นหนึ่งใน ${STATUSES.join(', ')}`);
  }
  if (!partial || has('pricePerDay')) {
    if (!isInt(dto.pricePerDay) || dto.pricePerDay < 0 || dto.pricePerDay > 5000)
      errors.push('pricePerDay ต้องเป็นจำนวนเต็ม 0 ถึง 5000');
  }
  if (!partial || has('year')) {
    if (!isInt(dto.year) || dto.year < 2550 || dto.year > 2569)
      errors.push('year ต้องเป็นจำนวนเต็ม 2550 ถึง 2569');
  }

  if (errors.length > 0) {
    throw new BadRequestException(errors.join('; '));
  }
}

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (type !== undefined && !TYPES.includes(type)) {
      throw new BadRequestException(`type ต้องเป็นหนึ่งใน ${TYPES.join(', ')}`);
    }
    if (status !== undefined && !STATUSES.includes(status)) {
      throw new BadRequestException(`status ต้องเป็นหนึ่งใน ${STATUSES.join(', ')}`);
    }
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }
    return this.equipmentsService.findAll(type, status, pageNumber, limitNumber);
  }

  @Get('search')                       // ต้องอยู่ก่อน :id
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.equipmentsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()                              // Nest คืน 201 ให้เอง
  create(@Body() dto: CreateEquipmentDto) {
    validate(dto, false);
    return this.equipmentsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEquipmentDto) {
    validate(dto, true);
    return this.equipmentsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}