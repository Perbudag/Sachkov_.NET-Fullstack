using CSharpFunctionalExtensions;
using DirectoryService.Contracts.Positions;
using DirectoryService.Core.Abstractions.Database;
using Microsoft.EntityFrameworkCore;
using Shared.Core.CQRS;
using Shared.Kernel;

namespace DirectoryService.Core.Services.Positions.GetAll;

internal class GetAllPositionsHandler : IQueryHandler<PositionDto[], GetAllPositionsQuery>
{
    private readonly IReadDbContext _context;

    public GetAllPositionsHandler(IReadDbContext context)
    {
        _context = context;
    }

    public async Task<Result<PositionDto[], Failure>> HandleAsync(GetAllPositionsQuery query, CancellationToken cancellationToken)
    {
        var responses = await _context.PositionsRead
            .OrderBy(p => p.Id)
            .Where(p => p.Id > (query.Cursor ?? Guid.Empty))
            .Take(query.PageSize)
            .Select(p => new PositionDto(
                Id: p.Id,
                Name: p.Name.ToString())
            )
            .ToArrayAsync(cancellationToken);

        return responses;
    }
}
