import { MigrationInterface, QueryRunner } from 'typeorm';

export class ChangeMessageFolderParentFolderIdToVarchar1775146046517
  implements MigrationInterface
{
  name = 'ChangeMessageFolderParentFolderIdToVarchar1775146046517';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "core"."messageFolder" ALTER COLUMN "parentFolderId" TYPE character varying USING "parentFolderId"::character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "core"."messageFolder" ALTER COLUMN "parentFolderId" TYPE uuid USING "parentFolderId"::uuid`,
    );
  }
}
