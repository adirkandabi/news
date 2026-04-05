using Backend.Models;
using Backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TagsController(IDataService dataService, ILogger<TagsController> logger) : ControllerBase
{
    [HttpGet]
    public ActionResult<IEnumerable<Tag>> GetAll()
    {
        logger.LogInformation("GET /api/tags");
        return Ok(dataService.GetTags());
    }

    [HttpGet("{id:int}")]
    public ActionResult<object> GetById(int id)
    {
        var tag = dataService.GetTagById(id);

        if (tag is null)
        {
            logger.LogWarning("GET /api/tags/{Id} — not found", id);
            return NotFound(new { message = $"Tag with id {id} was not found." });
        }

        return Ok(new { tagId = tag.TagId, tagName = tag.TagName });
    }

    [HttpGet("search")]
    public ActionResult<IEnumerable<Tag>> SearchByPrefix([FromQuery] string prefix)
    {
        if (string.IsNullOrWhiteSpace(prefix))
            return BadRequest(new { message = "prefix query parameter is required." });

        return Ok(dataService.GetTagsByPrefix(prefix));
    }
}
