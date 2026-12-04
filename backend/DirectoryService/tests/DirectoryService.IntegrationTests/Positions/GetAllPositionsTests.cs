using DirectoryService.Contracts.Positions;
using DirectoryService.IntegrationTests.TestData;
using Shared.Framework.Endpoints;
using System.Net;
using System.Net.Http.Json;

namespace DirectoryService.IntegrationTests.Positions;

public class GetAllPositionsTests : DirectoryBaseTests
{
    public GetAllPositionsTests(DirectoryTestWebFactory factory) : base(factory) { }

    [Fact]
    public async Task Get_all_positions_With_existing_data_Should_return_positions()
    {
        // arrange
        var cancellationToken = TestContext.Current.CancellationToken;
        var id = await ExecuteInDbAsync(db => DbTestData.CreatePositionAsync(db, "Директор", cancellationToken));

        // act
        var response = await HttpClient.GetAsync("api/Positions", cancellationToken);
        var envelope = await response.Content.ReadFromJsonAsync<Envelope<PositionDto[]>>(cancellationToken);

        // assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.False(envelope?.IsError);
        Assert.Contains(envelope!.Result!, position => position.Id == id);
    }

    [Fact]
    public async Task Get_positions_With_page_size_and_cursor_Should_return_all_positions_across_pages()
    {
        // arrange
        var cancellationToken = TestContext.Current.CancellationToken;
        var positionIds = new List<Guid>();

        for (var index = 0; index < 5; index++)
        {
            var id = await ExecuteInDbAsync(db =>
                DbTestData.CreatePositionAsync(db, $"Позиция {index}", cancellationToken));
            positionIds.Add(id);
        }

        // act
        var firstPage = await GetPageAsync("api/Positions?pageSize=2", cancellationToken);
        var secondPage = await GetPageAsync(
            $"api/Positions?pageSize=2&cursor={firstPage[^1].Id}",
            cancellationToken);
        var thirdPage = await GetPageAsync(
            $"api/Positions?pageSize=2&cursor={secondPage[^1].Id}",
            cancellationToken);

        // assert
        Assert.Equal(2, firstPage.Length);
        Assert.Equal(2, secondPage.Length);
        Assert.Single(thirdPage);

        var receivedIds = firstPage
            .Concat(secondPage)
            .Concat(thirdPage)
            .Select(position => position.Id)
            .ToArray();

        Assert.Equal(receivedIds.Length, receivedIds.Distinct().Count());
        Assert.Equal(positionIds.Order(), receivedIds.Order());
    }

    private async Task<PositionDto[]> GetPageAsync(string requestUri, CancellationToken cancellationToken)
    {
        var response = await HttpClient.GetAsync(requestUri, cancellationToken);
        var envelope = await response.Content.ReadFromJsonAsync<Envelope<PositionDto[]>>(cancellationToken);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.False(envelope?.IsError);

        return envelope!.Result!;
    }
}
