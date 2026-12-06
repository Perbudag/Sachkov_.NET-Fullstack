using DirectoryService.Contracts.Departments;
using Shared.Core.CQRS;
using Shared.Framework.Endpoints;

namespace DirectoryService.Core.Services.Departments.GetAll;

public record GetAllDepartmentsQuery(
    string? Search = null,
    Guid? ParentId = null,
    IList<Guid>? Locations = null,
    IList<Guid>? ExceptionIds = null,
    bool? IsDeleted = null,
    string SortBy = nameof(DepartmentListItemDto.Id),
    string SortDir = "asc",
    int Page = 1,
    int PageSize = 50) : IQuery<GetAllDepartmentsQuery, PageResult<DepartmentListItemDto[]>>
{
    public static implicit operator GetAllDepartmentsQuery(GetAllDepartmentsRequest request) => new(
        Search: request.Search,
        ParentId: request.ParentId,
        Locations: request.Locations,
        ExceptionIds: request.ExceptionIds,
        IsDeleted: request.IsDeleted,
        SortBy: request.SortBy,
        SortDir: request.SortDir,
        Page: request.Page,
        PageSize: request.PageSize
    );
}