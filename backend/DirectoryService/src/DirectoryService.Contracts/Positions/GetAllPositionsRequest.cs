namespace DirectoryService.Contracts.Positions;

public record GetAllPositionsRequest(
    string? Search,
    Guid? Cursor,
    int PageSize = 20);