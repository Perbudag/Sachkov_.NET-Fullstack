using DirectoryService.Contracts.Positions;
using DirectoryService.Core.Services.Positions.Create;
using DirectoryService.Core.Services.Positions.Delete;
using DirectoryService.Core.Services.Positions.GetAll;
using DirectoryService.Core.Services.Positions.GetById;
using DirectoryService.Core.Services.Positions.Update;
using Microsoft.AspNetCore.Mvc;
using Shared.Core.CQRS;
using Shared.Framework.Endpoints;

namespace DirectoryService.Presenters;


[Route("api/[controller]")]
[ApiController]
public class PositionsController : ControllerBase
{
    [HttpGet]
    public async Task<EndpointResult<PositionDto[]>> GetAll(
        [FromServices] ISender sender,
        [FromQuery] GetAllPositionsRequest request,
        CancellationToken cancellationToken = default)
    {
        return await sender.SendAsync((GetAllPositionsQuery)request, cancellationToken);
    }


    [HttpGet("{id:guid}")]
    public async Task<EndpointResult<PositionDto>> GetById(
        [FromServices] ISender sender,
        [FromRoute] Guid id,
        CancellationToken cancellationToken = default)
    {
        return await sender.SendAsync((GetByIdPositionsQuery)id, cancellationToken);
    }


    [HttpPost]
    public async Task<EndpointResult<Guid>> Create(
        [FromServices] ISender sender,
        [FromBody] CreatePositionRequest request,
        CancellationToken cancellationToken = default)
    {
        return await sender.SendAsync((CreatePositionCommand)request, cancellationToken);
    }


    [HttpPatch("{id:guid}")]
    public async Task<EndpointResult<PositionDto>> Update(
        [FromServices] ISender sender,
        [FromRoute] Guid id,
        [FromBody] UpdatePositionRequest request,
        CancellationToken cancellationToken = default)
    {
        return await sender.SendAsync((UpdatePositionCommand)(id, request), cancellationToken);
    }


    [HttpDelete("{id:guid}")]
    public async Task<EndpointResult> Delete(
        [FromServices] ISender sender,
        [FromRoute] Guid id,
        CancellationToken cancellationToken = default)
    {
        return await sender.SendAsync((DeletePositionCommand)id, cancellationToken);
    }
}