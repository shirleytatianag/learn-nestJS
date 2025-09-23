import { MigrationInterface, QueryRunner } from "typeorm";

export class NewFields1758648340944 implements MigrationInterface {
    name = 'NewFields1758648340944'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "category" ADD "description" character varying(800)`);
        await queryRunner.query(`ALTER TABLE "category" ADD "cover_image" character varying(800)`);
        await queryRunner.query(`ALTER TABLE "post" DROP COLUMN "cover_image"`);
        await queryRunner.query(`ALTER TABLE "post" ADD "cover_image" character varying(800)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "post" DROP COLUMN "cover_image"`);
        await queryRunner.query(`ALTER TABLE "post" ADD "cover_image" character varying(255)`);
        await queryRunner.query(`ALTER TABLE "category" DROP COLUMN "cover_image"`);
        await queryRunner.query(`ALTER TABLE "category" DROP COLUMN "description"`);
    }

}
