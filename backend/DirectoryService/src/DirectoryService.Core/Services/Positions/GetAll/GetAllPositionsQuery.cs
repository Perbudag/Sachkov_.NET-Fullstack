using DirectoryService.Contracts.Positions;
using Shared.Core.CQRS;

namespace DirectoryService.Core.Services.Positions.GetAll;

public record GetAllPositionsQuery(string? Search, Guid? Cursor, int PageSize) : IQuery<GetAllPositionsQuery, PositionDto[]>
{
    public static implicit operator GetAllPositionsQuery(GetAllPositionsRequest request) =>
        new(request.Search, request.Cursor, request.PageSize);
}