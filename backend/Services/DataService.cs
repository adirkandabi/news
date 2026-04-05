using System.Text.Json;
using System.Text.Json.Serialization;
using Backend.Models;

namespace Backend.Services;

/// <summary>
/// Singleton service that reads articles and tags from JSON files once at startup
/// and caches them in memory for the lifetime of the application.
/// </summary>
public class DataService : IDataService
{
    private readonly IReadOnlyList<Article> _articles;
    private readonly IReadOnlyList<Tag> _tags;

    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        NumberHandling = JsonNumberHandling.AllowReadingFromString
    };

    public DataService(IWebHostEnvironment env, ILogger<DataService> logger)
    {
        _articles = LoadJson<Article>(Path.Combine(env.ContentRootPath, "data.json"), logger);
        _tags = LoadJson<Tag>(Path.Combine(env.ContentRootPath, "jsonDataTags.json"), logger);

        logger.LogInformation("DataService initialised: {ArticleCount} articles, {TagCount} tags loaded.",
            _articles.Count, _tags.Count);
    }

    public IReadOnlyList<Article> GetArticles() => _articles;

    public Article? GetArticleById(int id) =>
        _articles.FirstOrDefault(a => a.Id == id);

    public IReadOnlyList<Tag> GetTags() => _tags;

    public Tag? GetTagById(int id) =>
        _tags.FirstOrDefault(t => t.TagId == id);

    public IReadOnlyList<Tag> GetTagsByPrefix(string prefix) =>
        _tags
            .Where(t => t.IsActive && t.TagName.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
            .ToList();

    private static IReadOnlyList<T> LoadJson<T>(string path, ILogger logger)
    {
        if (!File.Exists(path))
        {
            logger.LogError("Data file not found: {Path}", path);
            return [];
        }

        try
        {
            string json = File.ReadAllText(path);
            return JsonSerializer.Deserialize<List<T>>(json, JsonOptions) ?? [];
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Failed to deserialise {Path}", path);
            return [];
        }
    }
}
