namespace DirectoryService.Contracts.Departments;

public record GetAllDepartmentsRequest(
    string? Search = null,
    Guid? ParentId = null,
    IList<Guid>? Locations = null,
    IList<Guid>? ExceptionIds = null,
    bool? IsDeleted = null,
    string SortBy = nameof(DepartmentListItemDto.Id),
    string SortDir = "asc",
    int Page = 1,
    int PageSize = 50);