using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace LottoResults.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "lottery_games",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Code = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    Name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Description = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: false),
                    PrimaryColour = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    SecondaryColour = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    MainNumberCount = table.Column<int>(type: "integer", nullable: false),
                    MainNumberMin = table.Column<int>(type: "integer", nullable: false),
                    MainNumberMax = table.Column<int>(type: "integer", nullable: false),
                    BonusLabel = table.Column<string>(type: "text", nullable: true),
                    BonusNumberMin = table.Column<int>(type: "integer", nullable: true),
                    BonusNumberMax = table.Column<int>(type: "integer", nullable: true),
                    DrawSchedule = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    DrawTime = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: false),
                    Currency = table.Column<string>(type: "character varying(3)", maxLength: 3, nullable: false),
                    IsActive = table.Column<bool>(type: "boolean", nullable: false),
                    SortOrder = table.Column<int>(type: "integer", nullable: false),
                    CreatedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_lottery_games", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "result_sources",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    SourceType = table.Column<int>(type: "integer", nullable: false),
                    Endpoint = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    IsActive = table.Column<bool>(type: "boolean", nullable: false),
                    LastSuccessfulSyncAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: true),
                    CreatedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_result_sources", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "lottery_draws",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    LotteryGameId = table.Column<Guid>(type: "uuid", nullable: false),
                    ExternalId = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    DrawNumber = table.Column<int>(type: "integer", nullable: false),
                    DrawDate = table.Column<DateOnly>(type: "date", nullable: false),
                    Status = table.Column<int>(type: "integer", nullable: false),
                    JackpotAmount = table.Column<decimal>(type: "numeric(18,2)", nullable: true),
                    Currency = table.Column<string>(type: "character varying(3)", maxLength: 3, nullable: false),
                    RolloverAmount = table.Column<decimal>(type: "numeric(18,2)", nullable: true),
                    PublishedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: true),
                    VerifiedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: true),
                    VerificationStatus = table.Column<int>(type: "integer", nullable: false),
                    CreatedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_lottery_draws", x => x.Id);
                    table.ForeignKey(
                        name: "FK_lottery_draws_lottery_games_LotteryGameId",
                        column: x => x.LotteryGameId,
                        principalTable: "lottery_games",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "notification_subscriptions",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    AnonymousUserId = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    UserId = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    LotteryGameId = table.Column<Guid>(type: "uuid", nullable: false),
                    NotificationType = table.Column<int>(type: "integer", nullable: false),
                    Endpoint = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: false),
                    CreatedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false),
                    IsActive = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_notification_subscriptions", x => x.Id);
                    table.ForeignKey(
                        name: "FK_notification_subscriptions_lottery_games_LotteryGameId",
                        column: x => x.LotteryGameId,
                        principalTable: "lottery_games",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "result_ingestion_logs",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    ResultSourceId = table.Column<Guid>(type: "uuid", nullable: false),
                    StartedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false),
                    CompletedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: true),
                    Status = table.Column<int>(type: "integer", nullable: false),
                    RecordsReceived = table.Column<int>(type: "integer", nullable: false),
                    RecordsInserted = table.Column<int>(type: "integer", nullable: false),
                    ErrorMessage = table.Column<string>(type: "character varying(2000)", maxLength: 2000, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_result_ingestion_logs", x => x.Id);
                    table.ForeignKey(
                        name: "FK_result_ingestion_logs_result_sources_ResultSourceId",
                        column: x => x.ResultSourceId,
                        principalTable: "result_sources",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "lottery_draw_numbers",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    LotteryDrawId = table.Column<Guid>(type: "uuid", nullable: false),
                    Number = table.Column<int>(type: "integer", nullable: false),
                    Position = table.Column<int>(type: "integer", nullable: false),
                    NumberType = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_lottery_draw_numbers", x => x.Id);
                    table.ForeignKey(
                        name: "FK_lottery_draw_numbers_lottery_draws_LotteryDrawId",
                        column: x => x.LotteryDrawId,
                        principalTable: "lottery_draws",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_lottery_draw_numbers_LotteryDrawId_Position",
                table: "lottery_draw_numbers",
                columns: new[] { "LotteryDrawId", "Position" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_lottery_draws_LotteryGameId_DrawDate",
                table: "lottery_draws",
                columns: new[] { "LotteryGameId", "DrawDate" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_lottery_draws_LotteryGameId_DrawNumber",
                table: "lottery_draws",
                columns: new[] { "LotteryGameId", "DrawNumber" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_lottery_games_Code",
                table: "lottery_games",
                column: "Code",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_notification_subscriptions_AnonymousUserId_LotteryGameId_No~",
                table: "notification_subscriptions",
                columns: new[] { "AnonymousUserId", "LotteryGameId", "NotificationType" });

            migrationBuilder.CreateIndex(
                name: "IX_notification_subscriptions_LotteryGameId",
                table: "notification_subscriptions",
                column: "LotteryGameId");

            migrationBuilder.CreateIndex(
                name: "IX_result_ingestion_logs_ResultSourceId",
                table: "result_ingestion_logs",
                column: "ResultSourceId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "lottery_draw_numbers");

            migrationBuilder.DropTable(
                name: "notification_subscriptions");

            migrationBuilder.DropTable(
                name: "result_ingestion_logs");

            migrationBuilder.DropTable(
                name: "lottery_draws");

            migrationBuilder.DropTable(
                name: "result_sources");

            migrationBuilder.DropTable(
                name: "lottery_games");
        }
    }
}
