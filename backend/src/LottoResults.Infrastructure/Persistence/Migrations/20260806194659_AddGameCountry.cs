using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace LottoResults.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class AddGameCountry : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Country",
                table: "lottery_games",
                type: "character varying(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "CountryCode",
                table: "lottery_games",
                type: "character varying(2)",
                maxLength: 2,
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Country",
                table: "lottery_games");

            migrationBuilder.DropColumn(
                name: "CountryCode",
                table: "lottery_games");
        }
    }
}
