"""Ortak pytest ayarları. Hazır; değiştirmeden kullanın."""

import pytest

from agaclar import AVL, BST


@pytest.fixture(params=[BST, AVL], ids=["BST", "AVL"])
def agac_sinifi(request):
    """Bu fixture'ı alan her test hem BST hem AVL için ayrı ayrı koşar."""
    return request.param
